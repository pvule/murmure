import { useState } from 'react'
import { MOODS, REACTIONS, MAX_COMMENT } from '../lib/constants'
import { isDistress, isHurtful, timeAgo } from '../lib/text'
import { useI18n } from '../i18n'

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
  const { t, lang } = useI18n()
  const [confirming, setConfirming] = useState(false)
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const isMine = post.user_id === userId
  const mood = MOODS.find((m) => m.id === post.mood) || MOODS[4]
  const pseudo = post.profiles?.pseudo || t('anonymous')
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
      setError(t('hurtful'))
      return
    }
    setSending(true)
    const err = await onComment(post.id, text)
    setSending(false)
    if (err) {
      setError(t('commentFailed', { error: err }))
      return
    }
    setDraft('')
    setError('')
  }

  const privateLines = REACTIONS.filter((r) => receivedReactions[r.id]).map((r) =>
    t('reactPrivate_' + r.id, { n: receivedReactions[r.id] })
  )

  return (
    <article className="card note" style={{ '--m': mood.color }}>
      <div className="nh">
        <span className="who">{pseudo}</span>
        {isMine && <span className="tag me">{t('you')}</span>}
        <span className="mood">
          <i />
          {t('mood_' + mood.id)}
        </span>
        <time dateTime={post.created_at}>{timeAgo(post.created_at, lang)}</time>
      </div>

      <p className="txt" dir="auto">
        {post.text}
      </p>

      {distress && !isMine && (
        <p className="care">
          {t('careOther')} <a href="#aide">{t('helpLinesLink')}</a>
        </p>
      )}
      {distress && isMine && (
        <p className="care">
          {t('careMine')} <a href="#aide">{t('careMineLink')}</a>
        </p>
      )}

      <div className="acts">
        {isMine ? (
          <div className="private">
            {privateLines.length ? (
              <>
                <b>{t('privateTitle')}</b> {privateLines.join(' · ')}
              </>
            ) : (
              t('privateEmpty')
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
              {t('react_' + r.id)}
            </button>
          ))
        )}

        <span className="sp" />

        <button type="button" className="ghost" aria-expanded={open} onClick={() => setOpen(!open)}>
          {comments.length ? t('commentCount', { n: comments.length }) : t('reply')}
        </button>

        {isMine ? (
          <>
            <button type="button" className="quiet" onClick={() => onToggleClosed(post.id, !post.comments_closed)}>
              {post.comments_closed ? t('reopenComments') : t('closeComments')}
            </button>
            <button type="button" className="quiet" onClick={handleDelete} onBlur={() => setConfirming(false)}>
              {confirming ? t('confirmDelete') : t('delete')}
            </button>
          </>
        ) : reported ? (
          <span className="quiet">{t('reported')}</span>
        ) : (
          <button type="button" className="quiet" onClick={() => onReport(post.id)}>
            {t('report')}
          </button>
        )}
      </div>

      {open && (
        <div className="coms">
          {comments.length === 0 && <p className="closed">{t('noReplies')}</p>}

          {comments.map((c) => (
            <div className="com" key={c.id}>
              <div className="ch">
                <span className="who">{c.profiles?.pseudo || t('anonymous')}</span>
                {c.user_id === userId && <span className="tag me">{t('you')}</span>}
                <time dateTime={c.created_at}>{timeAgo(c.created_at, lang)}</time>
                {c.user_id === userId && (
                  <button type="button" className="quiet" onClick={() => onDeleteComment(c.id)}>
                    {t('delete')}
                  </button>
                )}
              </div>
              <p dir="auto">{c.text}</p>
            </div>
          ))}

          {post.comments_closed ? (
            <p className="closed">{t('closedByAuthor')}</p>
          ) : (
            <div className="reply">
              <textarea
                dir="auto"
                value={draft}
                maxLength={MAX_COMMENT}
                placeholder={t('replyPlaceholder')}
                aria-label={t('commentAria')}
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
                  {sending ? t('sending') : t('send')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  )
}
