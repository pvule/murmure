import { useEffect, useMemo, useState } from 'react'
import { LOCALES } from './locales/index.js'
import { I18nContext, detectLanguage, makeT, saveLanguage, RTL } from './index.js'

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = RTL.has(lang) ? 'rtl' : 'ltr'
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      t: makeT(lang),
      setLang: (code) => {
        if (!LOCALES[code]) return
        setLangState(code)
        saveLanguage(code)
      },
    }),
    [lang]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
