import { useState } from 'react'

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

function EmailForm({ buttonLabel, sentText, onSubmit }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sentTo, setSentTo] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    const clean = email.trim()
    if (!isValidEmail(clean)) {
      setError("Cette adresse e-mail n'est pas valide.")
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
        📩 {sentText} <b>{sentTo}</b>. Pense à regarder dans les spams.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        placeholder="ton-adresse@exemple.com"
        aria-label="Adresse e-mail"
        autoComplete="email"
        style={inputStyle}
        onChange={(e) => {
          setEmail(e.target.value)
          setError('')
        }}
      />
      <div className="foot" style={{ marginTop: 10 }}>
        <span className="err" style={{ marginTop: 0 }}>{error}</span>
        <button type="submit" className="primary" disabled={sending || !email.trim()}>
          {sending ? 'Envoi…' : buttonLabel}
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
  const [confirming, setConfirming] = useState(false)

  return (
    <section className="card compose" style={{ marginBottom: 14 }}>
      <div className="foot" style={{ marginTop: 0, alignItems: 'flex-start' }}>
        <h2 style={titleStyle}>Mon compte</h2>
        <button type="button" className="quiet" onClick={onClose}>
          Fermer
        </button>
      </div>

      {!isAnonymous ? (
        <>
          <p style={{ margin: '0 0 6px' }}>
            ✅ Ton compte est sauvegardé avec <b>{email}</b>.
          </p>
          <p className="hint" style={{ margin: 0 }}>
            Personne d'autre ne voit cette adresse : sur Murmure, tu restes seulement ton pseudo. Tu
            peux te reconnecter sur n'importe quel appareil avec « Se connecter ».
          </p>
          <div className="foot">
            <span />
            <button
              type="button"
              className="ghost"
              onClick={() => (confirming ? onSignOut() : setConfirming(true))}
              onBlur={() => setConfirming(false)}
            >
              {confirming ? 'Confirmer la déconnexion' : 'Se déconnecter'}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="hint" style={{ margin: '0 0 16px', fontSize: 15 }}>
            Tu es en <b>mode anonyme</b>. Ton compte vit seulement dans ce navigateur : si tu vides ton
            historique ou changes d'appareil, tu perdras l'accès à tes murmures.
          </p>

          <h3 style={{ ...titleStyle, fontSize: 20 }}>Garder mon compte</h3>
          <p className="hint" style={{ margin: 0, fontSize: 15 }}>
            Ajoute ton e-mail : tu gardes ton pseudo et tes murmures, et tu pourras les retrouver
            partout. Ton adresse reste privée, personne ne la voit.
          </p>
          {pendingEmail ? (
            <div className="banner" style={{ marginTop: 10, marginBottom: 0 }}>
              📩 En attente de confirmation : ouvre l'e-mail envoyé à <b>{pendingEmail}</b> et
              clique sur le lien.
            </div>
          ) : (
            <EmailForm
              buttonLabel="Sauvegarder"
              sentText="Lien de confirmation envoyé à"
              onSubmit={onSave}
            />
          )}

          <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '22px 0 16px' }} />

          <h3 style={{ ...titleStyle, fontSize: 20 }}>Tu as déjà un compte sauvegardé ?</h3>
          <p className="hint" style={{ margin: 0, fontSize: 15 }}>
            Reçois un lien de connexion par e-mail, sans mot de passe. Attention : le compte anonyme
            de ce navigateur sera remplacé par le tien.
          </p>
          <EmailForm
            buttonLabel="Se connecter"
            sentText="Lien de connexion envoyé à"
            onSubmit={onSignIn}
          />
        </>
      )}
    </section>
  )
}