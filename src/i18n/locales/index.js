import fr from './fr.js'
import en from './en.js'
import es from './es.js'
import pt from './pt.js'
import ar from './ar.js'
import sw from './sw.js'
import ln from './ln.js'
import zh from './zh.js'
import ja from './ja.js'
import ko from './ko.js'
import hi from './hi.js'
import ru from './ru.js'
import de from './de.js'
import it from './it.js'
import tr from './tr.js'
import id from './id.js'

export const LOCALES = { fr, en, es, pt, ar, sw, ln, zh, ja, ko, hi, ru, de, it, tr, id }

// Nom de chaque langue écrit dans la langue elle-même, pour le menu
export const LANGUAGES = [
  { code: 'fr', name: 'Français' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'pt', name: 'Português' },
  { code: 'ar', name: 'العربية' },
  { code: 'sw', name: 'Kiswahili' },
  { code: 'ln', name: 'Lingála' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ru', name: 'Русский' },
  { code: 'de', name: 'Deutsch' },
  { code: 'it', name: 'Italiano' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'id', name: 'Bahasa Indonesia' },
]

// Langue de secours quand un texte manque (le lingala retombe sur le français)
export const FALLBACK = { ln: 'fr' }
