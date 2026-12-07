import { useI18n } from '../i18n'

// Lignes d'écoute par pays. Les noms des pays sont traduits automatiquement par le navigateur.
const GROUPS = [
  [['NG', '0800 078 7746'], ['GH', '0800 678 678'], ['ZA', '0800 567 567'], ['KE', '+254 722 178 177']],
  [['FR', '3114'], ['BE', '0800 32 123'], ['CH', '143'], ['GB', '116 123'], ['IE', '116 123'], ['DE', '0800 111 0 111'], ['ES', '024']],
  [['CA', '988'], ['US', '988'], ['BR', '188']],
  [['IN', '14416'], ['JP', '0570-783-556'], ['KR', '109'], ['AU', '13 11 14']],
]

export default function HelpLines({ withEmergency = false }) {
  const { t, lang } = useI18n()

  let names
  try {
    names = new Intl.DisplayNames([lang, 'en'], { type: 'region' })
  } catch {
    names = { of: (code) => code }
  }
  const country = (code) => names.of(code)
  // Le français met une espace avant les deux-points, les autres langues non
  const sep = lang === 'fr' ? ' : ' : ': '

  return (
    <ul>
      <li>
        <b>
          {country('GA')}{sep}1324
        </b>
        , {t('helpGabon')}
        {withEmergency &&
          `. ${t('emergency')}${sep}SAMU 1488 · ${t('police')} 177 · ${t('firefighters')} 18`}
      </li>
      <li>
        {country('CI')}{sep}143 ({t('free247')})
      </li>
      {GROUPS.map((group, i) => (
        <li key={i}>
          {group.map(([code, number]) => `${country(code)}${sep}${number}`).join(' · ')}
        </li>
      ))}
      <li>
        {t('elsewhere')}{' '}
        <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
          findahelpline.com
        </a>{' '}
        {t('findHelpline')}
      </li>
    </ul>
  )
}
