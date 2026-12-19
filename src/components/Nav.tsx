import { useStore, type Route } from '../store'
import { Avatar, Button, Spacer } from './ui'

type Section = 'portfolio' | 'discover' | 'people' | 'saved'

const SECTION: Record<Route, Section | null> = {
  pool: null,
  start: 'portfolio',
  import: 'portfolio',
  cv: 'portfolio',
  linkedin: 'portfolio',
  review: 'portfolio',
  portfolio: 'portfolio',
  share: 'portfolio',
  discover: 'discover',
  contest: 'discover',
  saved: 'saved',
  people: 'people',
  teams: 'people',
  person: 'people',
  team: 'people',
}

const ITEMS: { label: string; to: string; section?: Section }[] = [
  { label: 'hustly.space', to: 'home' },
  { label: 'Competition pool', to: 'pool' },
  { label: 'Discover', to: 'discover', section: 'discover' },
  { label: 'Team matching', to: 'people', section: 'people' },
  { label: 'Saved', to: 'savedHome', section: 'saved' },
  { label: 'My portfolio', to: 'home', section: 'portfolio' },
]

function NavShell({ children }: { children: React.ReactNode }) {
  return (
    <nav className="sticky top-0 z-20 border-b border-line bg-bar">
      <div className="mx-auto flex h-[66px] max-w-[1440px] items-center gap-4 overflow-x-auto px-4 sm:px-8 xl:px-16 [scrollbar-width:none]">
        {children}
      </div>
    </nav>
  )
}

function LangAndAvatar() {
  const { toggleLang, reset, t } = useStore()
  return (
    <>
      <Button label="EN / VI" variant="secondary" onClick={toggleLang} />
      <button
        type="button"
        onClick={reset}
        title={t('Reset demo')}
        className="shrink-0 rounded-full transition-opacity hover:opacity-85"
      >
        <Avatar initials="VY" size={36} />
      </button>
    </>
  )
}

export function MainNav() {
  const { route } = useStore()
  const current = SECTION[route]
  return (
    <NavShell>
      {ITEMS.map((item) => (
        <Button
          key={item.label}
          label={item.label}
          to={item.to}
          variant={item.section && item.section === current ? 'active' : 'tab'}
          className={item.label === 'hustly.space' ? 'font-display !font-extrabold !text-text' : undefined}
        />
      ))}
      <Spacer />
      <LangAndAvatar />
    </NavShell>
  )
}

/** Navigation shown inside a competition (Figma "Competition navigation"). */
export function CompetitionNav() {
  const { t } = useStore()
  return (
    <NavShell>
      <Button label="hustly.space" variant="tab" to="home" className="font-display !font-extrabold !text-text" />
      <Button label="Teams" variant="active" />
      {['Rounds & submit', 'Announcements', 'Discussion'].map((l) => (
        <span
          key={l}
          title={t('Not part of this prototype')}
          className="shrink-0 cursor-not-allowed px-2 text-sm font-semibold whitespace-nowrap text-muted"
        >
          {t(l)}
        </span>
      ))}
      <Spacer />
      <Button label="My competition portfolio" variant="secondary" to="start" />
      <LangAndAvatar />
    </NavShell>
  )
}
