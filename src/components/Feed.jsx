import { useEffect, useState } from 'react'
import { MOODS } from '../lib/constants'
import { useI18n } from '../i18n'
import PostCard from './PostCard'

const FILTERS = [{ id: 'all' }, ...MOODS, { id: 'mine' }]

export default function Feed({
  posts,
  userId,
  loading,
  commentsByPost,
  myReactions,
  receivedReactions,
  reportedIds,
  actions,
}) {
  const { t } = useI18n()
  const [filter, setFilter] = useState('all')
  const [, setTick] = useState(0)

  // Met à jour les « il y a 5 min » chaque minute
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60000)
    return () => clearInterval(id)
  }, [])

  const visible = posts.filter((p) => {
    if (filter === 'all') return true
    if (filter === 'mine') return p.user_id === userId
    return p.mood === filter
  })

  let empty = null
  if (!loading && visible.length === 0) {
    if (filter === 'mine') empty = [t('emptyMineTitle'), t('emptyMineText')]
    else if (posts.length) empty = [t('emptyMoodTitle'), t('emptyMoodText')]
    else empty = [t('emptyTitle'), t('emptyText')]
  }

  return (
    <>
      <section className="feedhead">
        <h2>{t('feedTitle')}</h2>
        <div className="filters" role="group" aria-label={t('filterAria')}>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="chip"
              aria-pressed={filter === f.id}
              style={f.color ? { '--m': f.color } : undefined}
              onClick={() => setFilter(f.id)}
            >
              {f.color && <i />}
              {f.id === 'all' ? t('filterAll') : f.id === 'mine' ? t('filterMine') : t('mood_' + f.id)}
            </button>
          ))}
        </div>
      </section>

      <div className="feed">
        {loading && <div className="empty">{t('loading')}</div>}
        {empty && (
          <div className="empty">
            <strong>{empty[0]}</strong>
            {empty[1]}
          </div>
        )}
        {visible.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            userId={userId}
            comments={commentsByPost[post.id]}
            myReaction={myReactions[post.id]}
            receivedReactions={receivedReactions[post.id]}
            reported={reportedIds.has(post.id)}
            {...actions}
          />
        ))}
      </div>
    </>
  )
}