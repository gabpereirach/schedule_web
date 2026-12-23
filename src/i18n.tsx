import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import fr from './data/locales/fr.json'
import en from './data/locales/en.json'
import pt from './data/locales/pt.json'
import { parse } from './dates'
import { useStored } from './storage'

// Le français sert de modèle : tsc signale toute clé absente des autres langues.
type Texts = typeof fr
const TEXTS: Record<Lang, Texts> = { fr, en, pt }
const LOCALES = { fr: 'fr-FR', en: 'en-GB', pt: 'pt-PT' } as const

export type Lang = 'fr' | 'en' | 'pt'
export const LANGS: Record<Lang, string> = { fr: 'Français', en: 'English', pt: 'Português' }
const isLang = (v: unknown): v is Lang => typeof v === 'string' && v in LANGS

/** Remplace {nom} par sa valeur. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (all, key: string) => String(values[key] ?? all))

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

function useValue() {
  const [lang, setLang] = useStored<Lang>('rek-lang', 'fr', isLang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return useMemo(() => {
    const { ui, demo } = TEXTS[lang]
    return {
      lang,
      setLang,
      ui,
      demo,
      /** Texte d'une donnée de démo ; renvoie l'identifiant s'il n'est pas traduit. */
      name: (group: 'projects' | 'tasks' | 'events' | 'grades', id: string) =>
        (demo[group] as Record<string, string>)[id] ?? id,
      date: (iso: string, options: Intl.DateTimeFormatOptions) =>
        parse(iso).toLocaleDateString(LOCALES[lang], options),
      number: (n: number) => n.toLocaleString(LOCALES[lang]),
    }
  }, [lang, setLang])
}

const Ctx = createContext<ReturnType<typeof useValue> | null>(null)
export const I18nProvider = ({ children }: { children: ReactNode }) => <Ctx value={useValue()}>{children}</Ctx>
export function useI18n() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useI18n doit être utilisé dans I18nProvider')
  return v
}
