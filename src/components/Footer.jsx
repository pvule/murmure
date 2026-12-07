import { useI18n } from '../i18n'
import HelpLines from './HelpLines'

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer id="aide">
      <div className="in">
        <h3>{t('footerTitle')}</h3>
        <p>{t('footerText')}</p>
        <HelpLines withEmergency />
        <p className="hint">{t('footerHint')}</p>
      </div>
    </footer>
  )
}
