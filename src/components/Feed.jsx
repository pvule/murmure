import { useEffect, useState } from 'react'
import { MOODS } from '../lib/constants'
import PostCard from './PostCard'

const FILTERS = [{ id: 'all', label: 'Tous' }, ...MOODS, { id: 'mine', label: 'Mes murmures' }]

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
    if (filter === 'mine') empty = ["Tu n'as encore rien écrit", "Ton premier murmure t'attend juste au-dessus."]
    else if (posts.length) empty = ['Rien dans cette humeur', 'Essaie une autre humeur, ou écris le premier.']
    else empty = ['Le carnet est encore vide', 'Sois la première voix. Écris quelque chose au-dessus.']
  }

  return (
    <>
      <section className="feedhead">
        <h2>Ce que les autres murmurent</h2>
        <div className="filters" role="group" aria-label="Filtrer">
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
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <div className="feed">
        {loading && <div className="empty">Ouverture du carnet…</div>}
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