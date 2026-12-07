import { useState } from 'react'
import { MOODS, MAX_POST } from '../lib/constants'
import { isDistress, isHurtful } from '../lib/text'
import { useI18n } from '../i18n'
import HelpLines from './HelpLines'

export default function Compose({ disabled, onPublish }) {
  const { t } = useI18n()
  const [text, setText] = useState('')
  const [mood, setMood] = useState(null)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const showHelp = isDistress(text)

  async function handlePublish() {
    const clean = text.trim()
    if (!clean) return
    if (!mood) {
      setError(t('chooseMood'))
      return
    }
    if (isHurtful(clean)) {
      setError(t('hurtful'))
      return
    }
    setSending(true)
    const err = await onPublish({ text: clean, mood })
    setSending(false)
    if (err) {
      setError(t('postFailed', { error: err }))
      return
    }
    setText('')
    setMood(null)
    setError('')
  }

  return (
    <section className="card compose">
      <label htmlFor="compose-text">{t('composeLabel')}</label>
      <textarea
        id="compose-text"
        dir="auto"
        value={text}
        maxLength={MAX_POST}
        placeholder={t('composePlaceholder')}
        onChange={(e) => {
          setText(e.target.value)
          setError('')
        }}
      />

      <div className="row moods" role="group" aria-label={t('moodAria')}>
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
            {t('mood_' + m.id)}
          </button>
        ))}
      </div>

      {showHelp && (
        <div className="help">
          <p>
            <b>{t('helpIntroBold')}</b> {t('helpIntro')}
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
          {sending ? t('publishing') : t('publish')}
        </button>
      </div>
      <div className="err">{error}</div>
    </section>
  )
}
