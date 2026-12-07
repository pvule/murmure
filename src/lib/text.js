import { HURTFUL, DISTRESS } from './words.js'

// Simplifie un texte pour comparer facilement, dans toutes les langues :
// minuscules, sans accents, sans voyelles courtes arabes, ة → ه et ى → ي
const normalize = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670]/g, '')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Construit un seul détecteur à partir des listes de toutes les langues
function makeDetector(lists) {
  const whole = []
  const part = []
  for (const l of Object.values(lists)) {
    whole.push(...(l.whole || []))
    part.push(...(l.part || []))
  }
  const alt = (words) => words.map((w) => escape(normalize(w))).join('|')
  const patterns = []
  // « Mot entier » : pas de lettre juste avant ni juste après, quel que soit l'alphabet
  if (whole.length) patterns.push(`(?<![\\p{L}\\p{M}\\p{N}])(?:${alt(whole)})(?![\\p{L}\\p{M}\\p{N}])`)
  if (part.length) patterns.push(`(?:${alt(part)})`)
  const re = new RegExp(patterns.join('|'), 'u')
  return (text) => re.test(normalize(text))
}

export const isHurtful = makeDetector(HURTFUL)
export const isDistress = makeDetector(DISTRESS)

// « il y a 5 min », « 5 minutes ago », « 5分前 »… dans la langue choisie
export function timeAgo(date, lang = 'fr') {
  const seconds = (Date.now() - new Date(date).getTime()) / 1000
  // Le navigateur ne sait pas bien écrire les dates en lingala : on les met en français
  const locale = lang === 'ln' ? 'fr' : lang
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  if (seconds < 60) return rtf.format(0, 'second')
  if (seconds < 3600) return rtf.format(-Math.floor(seconds / 60), 'minute')
  if (seconds < 86400) return rtf.format(-Math.floor(seconds / 3600), 'hour')
  if (seconds < 604800) return rtf.format(-Math.floor(seconds / 86400), 'day')
  return new Date(date).toLocaleDateString(locale, { day: 'numeric', month: 'long' })
}
