import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import vi from './i18n/vi'

export type Lang = 'en' | 'vi'

export type Route =
  | 'pool'
  | 'start'
  | 'import'
  | 'cv'
  | 'linkedin'
  | 'review'
  | 'portfolio'
  | 'discover'
  | 'contest'
  | 'saved'
  | 'people'
  | 'teams'
  | 'person'
  | 'team'
  | 'share'

/** Prototype flags, mirroring the `@set:<flag>:<value>:<screen>` links in the Figma file. */
export interface Flags {
  imported: boolean
  saved: boolean
  reminder: boolean
  invited: boolean
  joined: boolean
  shared: boolean
}

const ROUTES: Route[] = [
  'pool', 'start', 'import', 'cv', 'linkedin', 'review', 'portfolio', 'discover',
  'contest', 'saved', 'people', 'teams', 'person', 'team', 'share',
]

/** Figma frame names that are state variants of one page. */
const ALIASES: Record<string, Route> = {
  contestSaved: 'contest',
  savedEmpty: 'saved',
  savedList: 'saved',
  savedAlerts: 'saved',
  personInvited: 'person',
  teamJoined: 'team',
  shareOn: 'share',
  contestHome: 'contest',
  savedHome: 'saved',
  personHome: 'person',
  teamHome: 'team',
  shareHome: 'share',
}

const DEFAULT_FLAGS: Flags = {
  imported: false,
  saved: false,
  reminder: false,
  invited: false,
  joined: false,
  shared: false,
}

const STORAGE_KEY = 'hustlyspace:state'

interface Stored {
  lang: Lang
  flags: Flags
}

function loadStored(): Stored {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Stored>
      return {
        lang: parsed.lang === 'vi' ? 'vi' : 'en',
        flags: { ...DEFAULT_FLAGS, ...parsed.flags },
      }
    }
  } catch {
    /* ignore corrupt storage */
  }
  return { lang: 'en', flags: DEFAULT_FLAGS }
}

function routeFromHash(): Route {
  const h = window.location.hash.replace(/^#\/?/, '')
  return (ROUTES as string[]).includes(h) ? (h as Route) : 'pool'
}

interface Store {
  route: Route
  lang: Lang
  flags: Flags
  /** Follow a Figma-style link: `home`, `discover`, `set:saved:true:contestSaved`… */
  go: (target: string) => void
  toggleLang: () => void
  reset: () => void
  t: (en: string) => string
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(routeFromHash)
  const [{ lang, flags }, setStored] = useState<Stored>(loadStored)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ lang, flags }))
    document.documentElement.lang = lang
  }, [lang, flags])

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = useCallback((r: Route) => {
    if (window.location.hash !== `#/${r}`) window.location.hash = `/${r}`
    setRoute(r)
    window.scrollTo({ top: 0 })
  }, [])

  const go = useCallback(
    (target: string) => {
      const t = target.replace(/^@/, '')
      if (t.startsWith('set:')) {
        const [, key, value, screen] = t.split(':')
        const next = { ...flags, [key]: value === 'true' }
        setStored((s) => ({ ...s, flags: next }))
        navigate(ALIASES[screen] ?? (screen as Route))
        return
      }
      if (t === 'home' || t === 'start') {
        navigate(flags.imported ? 'portfolio' : 'start')
        return
      }
      const r = ALIASES[t] ?? t
      if ((ROUTES as string[]).includes(r)) navigate(r as Route)
    },
    [flags, navigate],
  )

  const toggleLang = useCallback(
    () => setStored((s) => ({ ...s, lang: s.lang === 'en' ? 'vi' : 'en' })),
    [],
  )

  const reset = useCallback(() => {
    setStored((s) => ({ ...s, flags: DEFAULT_FLAGS }))
    navigate('pool')
  }, [navigate])

  const t = useCallback(
    (en: string) => {
      if (lang === 'en') return en
      const v = vi[en]
      if (v === undefined && import.meta.env.DEV) console.warn('[i18n] missing VI string:', en)
      return v ?? en
    },
    [lang],
  )

  const value = useMemo(
    () => ({ route, lang, flags, go, toggleLang, reset, t }),
    [route, lang, flags, go, toggleLang, reset, t],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore must be used inside <StoreProvider>')
  return s
}
