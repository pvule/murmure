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
import { useI18n } from './i18n'

export default function App() {
  const { t } = useI18n()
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
    showToast(t(err ? 'pseudoFailed' : 'pseudoNew'))
  }

  async function handlePublish(post) {
    const err = await createPost(post)
    if (!err) showToast(t('published'))
    return err
  }

  const actions = {
    onDelete: async (id) => {
      const err = await deletePost(id)
      showToast(t(err ? 'deleteFailed' : 'deleted'))
    },
    onToggleClosed: async (id, closed) => {
      const err = await setCommentsClosed(id, closed)
      if (err) showToast(t('changeFailed'))
      else showToast(t(closed ? 'commentsClosed' : 'commentsReopened'))
    },
    onReact: async (postId, type) => {
      const err = await toggleReaction(postId, type)
      if (err) showToast(t('reactionFailed'))
    },
    onReport: async (postId) => {
      const err = await report(postId)
      showToast(t(err ? 'reportFailed' : 'reportDone'))
    },
    onComment: (postId, text) => addComment(postId, text),
    onDeleteComment: async (id) => {
      const err = await deleteComment(id)
      if (err) showToast(t('deleteFailed'))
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
        {profileError && <div className="banner error">{t('connectionError', { error: profileError })}</div>}
        {postsError && <div className="banner error">{t('feedError', { error: postsError })}</div>}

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