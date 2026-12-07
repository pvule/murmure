import { useMemo } from 'react'
import { useI18n, LANGUAGES } from '../i18n'

function Stars() {
  const stars = useMemo(() => {
    let seed = 7
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    return Array.from({ length: 90 }, () => ({
      cx: rand() * 1200,
      cy: rand() * 400,
      r: rand() * 1.4 + 0.3,
      o: rand() * 0.6 + 0.2,
    }))
  }, [])

  return (
    <g>
      {stars.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#fff" opacity={s.o} />
      ))}
    </g>
  )
}

export default function Header({ pseudo, onRegenerate, busy, onAccount, isAnonymous }) {
  const { t, lang, setLang } = useI18n()

  return (
    <header className="sky">
      <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#151c36" />
            <stop offset="1" stopColor="#2a3158" />
          </linearGradient>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#f6eed8" stopOpacity=".35" />
            <stop offset="1" stopColor="#f6eed8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="moon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbf6e9" />
            <stop offset="1" stopColor="#e3dcc6" />
          </linearGradient>
          <g id="paper">
            <rect x="-34" y="-22" width="68" height="44" rx="3" fill="#f7f3ea" />
            <rect x="-34" y="14" width="68" height="8" rx="2" fill="#e2dccd" />
            <path d="M-24-10h40M-24-2h48M-24 6h30" stroke="#b9b3c8" strokeWidth="2" strokeLinecap="round" />
          </g>
        </defs>
        <rect width="1200" height="420" fill="url(#g)" />
        <Stars />
        <circle cx="1010" cy="120" r="150" fill="url(#glow)" />
        <circle cx="1010" cy="120" r="64" fill="url(#moon)" />
        <circle cx="988" cy="100" r="10" fill="#e1d9c2" />
        <circle cx="1032" cy="142" r="7" fill="#e1d9c2" />
        <circle cx="1022" cy="96" r="4" fill="#e1d9c2" />
        <g className="slip">
          <use href="#paper" transform="translate(880 270) rotate(-12)" opacity=".9" />
        </g>
        <g className="slip" style={{ animationDelay: '-3s' }}>
          <use href="#paper" transform="translate(1120 300) rotate(9) scale(.8)" opacity=".75" />
        </g>
        <g className="slip" style={{ animationDelay: '-6s' }}>
          <use href="#paper" transform="translate(760 180) rotate(6) scale(.6)" opacity=".55" />
        </g>
      </svg>

      <div className="top">
        <div className="brand">Murmure</div>
        <div className="topr">
          <select
            className="lang"
            value={lang}
            aria-label={t('language')}
            onChange={(e) => setLang(e.target.value)}
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
          <div className="me">
            <span>{t('youAre', { pseudo: <b>{pseudo || '…'}</b> })}</span>
            <button type="button" onClick={onRegenerate} disabled={!pseudo || busy}>
              {t('otherPseudo')}
            </button>
            <button type="button" onClick={onAccount} disabled={!pseudo}>
              {t('myAccount')}
              {isAnonymous ? '' : ' ✓'}
            </button>
          </div>
        </div>
      </div>

      <div className="hero">
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroText')}</p>
      </div>
    </header>
  )
}