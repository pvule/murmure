import { useState } from 'react'
import { useI18n } from '../i18n'

const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

const inputStyle = {
  width: '100%',
  border: '1px solid var(--line)',
  background: 'var(--bg)',
  borderRadius: 12,
  padding: '12px 14px',
  fontSize: 16,
  marginTop: 8,
}

const titleStyle = {
  font: '400 24px/1.2 "Instrument Serif", Georgia, serif',
  margin: '0 0 6px',
}

function EmailForm({ buttonLabel, sentKey, onSubmit }) {
  const { t } = useI18n()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sentTo, setSentTo] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    const clean = email.trim()
    if (!isValidEmail(clean)) {
      setError('err_invalidEmail')
      return
    }
    setSending(true)
    const err = await onSubmit(clean)
    setSending(false)
    if (err) {
      setError(err)
      return
    }
    setError('')
    setSentTo(clean)
  }

  if (sentTo) {
    return (
      <div className="banner" style={{ marginTop: 10, marginBottom: 0 }}>
        📩 {t(sentKey, { email: <b>{sentTo}</b> })}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        placeholder={t('emailPlaceholder')}
        aria-label={t('emailAria')}
        autoComplete="email"
        style={inputStyle}
        onChange={(e) => {
          setEmail(e.target.value)
          setError('')
        }}
      />
      <div className="foot" style={{ marginTop: 10 }}>
        {/* error est une clé (err_…) ou un message brut de Supabase : t() renvoie ce dernier tel quel */}
        <span className="err" style={{ marginTop: 0 }}>{error && t(error)}</span>
        <button type="submit" className="primary" disabled={sending || !email.trim()}>
          {sending ? t('sending') : buttonLabel}
        </button>
      </div>
    </form>
  )
}

export default function AccountPanel({
  isAnonymous,
  email,
  pendingEmail,
  onSave,
  onSignIn,
  onSignOut,
  onClose,
}) {
  const { t } = useI18n()
  const [confirming, setConfirming] = useState(false)

  return (
    <section className="card compose" style={{ marginBottom: 14 }}>
      <div className="foot" style={{ marginTop: 0, alignItems: 'flex-start' }}>
        <h2 style={titleStyle}>{t('accountTitle')}</h2>
        <button type="button" className="quiet" onClick={onClose}>
          {t('close')}
        </button>
      </div>

      {!isAnonymous ? (
        <>
          <p style={{ margin: '0 0 6px' }}>✅ {t('savedWith', { email: <b>{email}</b> })}</p>
          <p className="hint" style={{ margin: 0 }}>
            {t('savedHint')}
          </p>
          <div className="foot">
            <span />
            <button
              type="button"
              className="ghost"
              onClick={() => (confirming ? onSignOut() : setConfirming(true))}
              onBlur={() => setConfirming(false)}
            >
              {confirming ? t('confirmSignOut') : t('signOut')}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="hint" style={{ margin: '0 0 16px', fontSize: 15 }}>
            {t('anonIntro', { mode: <b>{t('anonMode')}</b> })}
          </p>

          <h3 style={{ ...titleStyle, fontSize: 20 }}>{t('keepTitle')}</h3>
          <p className="hint" style={{ margin: 0, fontSize: 15 }}>
            {t('keepText')}
          </p>
          {pendingEmail ? (
            <div className="banner" style={{ marginTop: 10, marginBottom: 0 }}>
              📩 {t('pending', { email: <b>{pendingEmail}</b> })}
            </div>
          ) : (
            <EmailForm buttonLabel={t('save')} sentKey="confirmSent" onSubmit={onSave} />
          )}

          <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '22px 0 16px' }} />

          <h3 style={{ ...titleStyle, fontSize: 20 }}>{t('haveAccountTitle')}</h3>
          <p className="hint" style={{ margin: 0, fontSize: 15 }}>
            {t('haveAccountText')}
          </p>
          <EmailForm buttonLabel={t('signIn')} sentKey="loginSent" onSubmit={onSignIn} />
        </>
      )}
    </section>
  )
}
