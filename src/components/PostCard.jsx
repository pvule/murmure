import { useState } from 'react'
import { MOODS, REACTIONS, MAX_COMMENT } from '../lib/constants'
import { isDistress, isHurtful, timeAgo } from '../lib/text'

export default function PostCard({
  post,
  userId,
  comments = [],
  myReaction,
  receivedReactions = {},
  reported,
  onDelete,
  onToggleClosed,
  onReact,
  onReport,
  onComment,
  onDeleteComment,
}) {
  const [confirming, setConfirming] = useState(false)
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const isMine = post.user_id === userId
  const mood = MOODS.find((m) => m.id === post.mood) || MOODS[4]
  const pseudo = post.profiles?.pseudo || 'Anonyme'
  const distress = isDistress(post.text)

  function handleDelete() {
    if (!confirming) {
      setConfirming(true)
      return
    }
    setConfirming(false)
    onDelete(post.id)
  }

  async function handleSend() {
    const text = draft.trim()
    if (!text) return
    if (isHurtful(text)) {
      setError('Ce message semble blessant. Ici, on se parle avec douceur.')
      return
    }
    setSending(true)
    const err = await onComment(post.id, text)
    setSending(false)
    if (err) {
      setError("Ton commentaire n'a pas pu être envoyé : " + err)
      return
    }
    setDraft('')
    setError('')
  }

  const privateLines = REACTIONS.filter((r) => receivedReactions[r.id]).map((r) =>
    r.privateText(receivedReactions[r.id])
  )

  return (
    <article className="card note" style={{ '--m': mood.color }}>
      <div className="nh">
        <span className="who">{pseudo}</span>
        {isMine && <span className="tag me">toi</span>}
        <span className="mood">
          <i />
          {mood.label}
        </span>
        <time dateTime={post.created_at}>{timeAgo(post.created_at)}</time>
      </div>

      <p className="txt">{post.text}</p>

      {distress && !isMine && (
        <p className="care">
          Ce murmure porte une grande douleur. Un mot doux peut compter.{' '}
          <a href="#aide">Lignes d'écoute</a>
        </p>
      )}
      {distress && isMine && (
        <p className="care">
          Tu n'es pas seul·e. <a href="#aide">Parler à quelqu'un maintenant</a>
        </p>
      )}

      <div className="acts">
        {isMine ? (
          <div className="private">
            {privateLines.length ? (
              <>
                <b>Visible par toi seul·e :</b> {privateLines.join(' · ')}
              </>
            ) : (
              'Les réactions des autres ne seront visibles que par toi.'
            )}
          </div>
        ) : (
          REACTIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              className="ghost"
              aria-pressed={myReaction === r.id}
              onClick={() => onReact(post.id, r.id)}
            >
              {r.label}
            </button>
          ))
        )}

        <span className="sp" />

        <button type="button" className="ghost" aria-expanded={open} onClick={() => setOpen(!open)}>
          {comments.length
            ? `${comments.length} commentaire${comments.length > 1 ? 's' : ''}`
            : 'Répondre'}
        </button>

        {isMine ? (
          <>
            <button type="button" className="quiet" onClick={() => onToggleClosed(post.id, !post.comments_closed)}>
              {post.comments_closed ? 'Rouvrir les commentaires' : 'Fermer les commentaires'}
            </button>
            <button type="button" className="quiet" onClick={handleDelete} onBlur={() => setConfirming(false)}>
              {confirming ? 'Confirmer la suppression' : 'Supprimer'}
            </button>
          </>
        ) : reported ? (
          <span className="quiet">Signalé</span>
        ) : (
          <button type="button" className="quiet" onClick={() => onReport(post.id)}>
            Signaler
          </button>
        )}
      </div>

      {open && (
        <div className="coms">
          {comments.length === 0 && <p className="closed">Personne n'a encore répondu.</p>}

          {comments.map((c) => (
            <div className="com" key={c.id}>
              <div className="ch">
                <span className="who">{c.profiles?.pseudo || 'Anonyme'}</span>
                {c.user_id === userId && <span className="tag me">toi</span>}
                <time dateTime={c.created_at}>{timeAgo(c.created_at)}</time>
                {c.user_id === userId && (
                  <button type="button" className="quiet" onClick={() => onDeleteComment(c.id)}>
                    Supprimer
                  </button>
                )}
              </div>
              <p>{c.text}</p>
            </div>
          ))}

          {post.comments_closed ? (
            <p className="closed">L'auteur·ice a fermé les commentaires.</p>
          ) : (
            <div className="reply">
              <textarea
                value={draft}
                maxLength={MAX_COMMENT}
                placeholder="Réponds avec douceur…"
                aria-label="Ton commentaire"
                onChange={(e) => {
                  setDraft(e.target.value)
                  setError('')
                }}
              />
              <div className="row">
                <span className="err">{error}</span>
                <button
                  type="button"
                  className="primary"
                  disabled={sending || !draft.trim()}
                  onClick={handleSend}
                >
                  {sending ? 'Envoi…' : 'Envoyer'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  )
}