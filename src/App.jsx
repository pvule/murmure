import { useMemo, useRef, useState } from 'react'
import Header from './components/Header'
import AccountPanel from './components/AccountPanel'
import Compose from './components/Compose'
import Feed from './components/Feed'
import Footer from './components/Footer'
import { useProfile } from './hooks/useProfile'
import { usePosts } from './hooks/usePosts'
import { useComments } from './hooks/useComments'
import { useReactions } from './hooks/useReactions'
import { useReports } from './hooks/useReports'

export default function App() {
  const {
    user,
    profile,
    error: profileError,
    isAnonymous,
    email,
    pendingEmail,
    regeneratePseudo,
    saveAccount,
    signInWithEmail,
    signOut,
  } = useProfile()
  const { posts, loading, error: postsError, createPost, deletePost, setCommentsClosed } = usePosts(user)

  const postIds = useMemo(() => posts.map((p) => p.id), [posts])
  const { byPost, addComment, deleteComment } = useComments(user, postIds)
  const { mine, received, toggleReaction } = useReactions(user)
  const { reported, report } = useReports(user)

  const [busy, setBusy] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  function showToast(message) {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }

  async function handleRegenerate() {
    setBusy(true)
    const err = await regeneratePseudo()
    setBusy(false)
    showToast(err ? "Le pseudo n'a pas pu changer." : 'Nouveau pseudo choisi ✨')
  }

  async function handlePublish(post) {
    const err = await createPost(post)
    if (!err) showToast('Ton murmure est en ligne.')
    return err
  }

  const actions = {
    onDelete: async (id) => {
      const err = await deletePost(id)
      showToast(err ? "La suppression n'a pas marché." : 'Murmure supprimé.')
    },
    onToggleClosed: async (id, closed) => {
      const err = await setCommentsClosed(id, closed)
      if (err) showToast("Le changement n'a pas marché.")
      else showToast(closed ? 'Commentaires fermés.' : 'Commentaires rouverts.')
    },
    onReact: async (postId, type) => {
      const err = await toggleReaction(postId, type)
      if (err) showToast("Ta réaction n'a pas pu être enregistrée.")
    },
    onReport: async (postId) => {
      const err = await report(postId)
      showToast(err ? "Le signalement n'a pas marché." : "Merci. C'est signalé.")
    },
    onComment: (postId, text) => addComment(postId, text),
    onDeleteComment: async (id) => {
      const err = await deleteComment(id)
      if (err) showToast("La suppression n'a pas marché.")
    },
  }

  return (
    <>
      <Header
        pseudo={profile?.pseudo}
        onRegenerate={handleRegenerate}
        busy={busy}
        onAccount={() => setAccountOpen(!accountOpen)}
        isAnonymous={isAnonymous}
      />

      <main>
        {profileError && <div className="banner error">Connexion impossible : {profileError}</div>}
        {postsError && <div className="banner error">Le carnet ne s'ouvre pas : {postsError}</div>}

        {accountOpen && (
          <AccountPanel
            isAnonymous={isAnonymous}
            email={email}
            pendingEmail={pendingEmail}
            onSave={saveAccount}
            onSignIn={signInWithEmail}
            onSignOut={signOut}
            onClose={() => setAccountOpen(false)}
          />
        )}

        <Compose disabled={!profile} onPublish={handlePublish} />

        <Feed
          posts={posts}
          userId={user?.id}
          loading={loading}
          commentsByPost={byPost}
          myReactions={mine}
          receivedReactions={received}
          reportedIds={reported}
          actions={actions}
        />
      </main>

      <Footer />

      <div className={'toast' + (toast ? ' on' : '')} role="status">
        {toast}
      </div>
    </>
  )
}