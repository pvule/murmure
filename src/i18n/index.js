import { Fragment, createContext, createElement, isValidElement, useContext } from 'react'
import { LOCALES, LANGUAGES, FALLBACK } from './locales/index.js'

const STORAGE_KEY = 'murmure-lang'
export const RTL = new Set(['ar'])

// Langue de départ : celle choisie avant, sinon celle du navigateur, sinon l'anglais
export function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && LOCALES[saved]) return saved
  } catch {
    // localStorage indisponible (navigation privée stricte)
  }
  for (const l of navigator.languages || [navigator.language]) {
    const code = String(l).toLowerCase().split('-')[0]
    if (LOCALES[code]) return code
  }
  return 'en'
}

// Remplace {nom} dans un texte. Si une valeur est un élément React (ex. <b>),
// renvoie une liste d'éléments au lieu d'une simple chaîne.
function format(text, vars) {
  if (!vars) return text
  const parts = text.split(/\{(\w+)\}/)
  const rich = parts.some((p, i) => i % 2 === 1 && isValidElement(vars[p]))
  if (!rich) return parts.map((p, i) => (i % 2 === 1 ? (vars[p] ?? `{${p}}`) : p)).join('')
  return parts.map((p, i) => createElement(Fragment, { key: i }, i % 2 === 1 ? vars[p] : p))
}

export function makeT(lang) {
  const dict = LOCALES[lang]
  const backup = LOCALES[FALLBACK[lang] || 'en']
  // Texte manquant dans une langue : langue de secours, puis français, puis la clé elle-même
  return (key, vars) => {
    const value = dict[key] ?? backup[key] ?? LOCALES.fr[key]
    if (value === undefined) return key
    if (typeof value === 'function') return value(vars ?? {})
    return format(value, vars)
  }
}

export const I18nContext = createContext(null)

export function saveLanguage(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // pas grave : le choix ne sera pas retenu
  }
}

export const useI18n = () => useContext(I18nContext)
export { LANGUAGES }
