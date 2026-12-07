import { useState } from 'react'
import { MOODS, MAX_POST } from '../lib/constants'
import { isDistress, isHurtful, HURTFUL_MESSAGE } from '../lib/text'
import HelpLines from './HelpLines'

export default function Compose({ disabled, onPublish }) {
  const [text, setText] = useState('')
  const [mood, setMood] = useState(null)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const showHelp = isDistress(text)

  async function handlePublish() {
    const clean = text.trim()
    if (!clean) return
    if (!mood) {
      setError('Choisis une humeur pour ton murmure.')
      return
    }
    if (isHurtful(clean)) {
      setError(HURTFUL_MESSAGE)
      return
    }
    setSending(true)
    const err = await onPublish({ text: clean, mood })
    setSending(false)
    if (err) {
      setError(err)
      return
    }
    setText('')
    setMood(null)
    setError('')
  }

  return (
    <section className="card compose">
      <label htmlFor="compose-text">Qu'est-ce que tu as sur le cœur ce soir ?</label>
      <textarea
        id="compose-text"
        value={text}
        maxLength={MAX_POST}
        placeholder="Écris librement. Personne ne saura que c'est toi."
        onChange={(e) => {
          setText(e.target.value)
          setError('')
        }}
      />

      <div className="row moods" role="group" aria-label="Ton humeur">
        {MOODS.map((m) => (
          <button
            key={m.id}
            type="button"
            className="chip"
            aria-pressed={mood === m.id}
            style={{ '--m': m.color }}
            onClick={() => {
              setMood(mood === m.id ? null : m.id)
              setError('')
            }}
          >
            <i />
            {m.label}
          </button>
        ))}
      </div>

      {showHelp && (
        <div className="help">
          <p>
            <b>Ce que tu ressens compte.</b> Si tu penses à te faire du mal, parle à quelqu'un
            maintenant, de vive voix :
          </p>
          <HelpLines />
        </div>
      )}

      <div className="foot">
        <span className="hint">
          {text.length} / {MAX_POST}
        </span>
        <button
          type="button"
          className="primary"
          disabled={disabled || sending || !text.trim()}
          onClick={handlePublish}
        >
          {sending ? 'Publication…' : 'Publier'}
        </button>
      </div>
      <div className="err">{error}</div>
    </section>
  )
}