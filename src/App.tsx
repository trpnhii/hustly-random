import { CompetitionNav, MainNav } from './components/Nav'
import { Contest, Discover, Pool, Saved } from './pages/Competitions'
import { Import, Review, SourceSelected, Start } from './pages/Onboarding'
import { Portfolio, Share } from './pages/Profile'
import { People, Person, Team, Teams } from './pages/Teams'
import { useStore, type Route } from './store'

const PAGES: Record<Route, () => React.ReactNode> = {
  pool: () => <Pool />,
  start: () => <Start />,
  import: () => <Import />,
  cv: () => <SourceSelected source="cv" />,
  linkedin: () => <SourceSelected source="linkedin" />,
  review: () => <Review />,
  portfolio: () => <Portfolio />,
  discover: () => <Discover />,
  contest: () => <Contest />,
  saved: () => <Saved />,
  people: () => <People />,
  teams: () => <Teams />,
  person: () => <Person />,
  team: () => <Team />,
  share: () => <Share />,
}

export default function App() {
  const { route } = useStore()
  return (
    <div className="min-h-screen bg-bg">
      {route === 'pool' ? <CompetitionNav /> : <MainNav />}
      <main
        key={route}
        className="mx-auto flex max-w-[1440px] animate-[fade_.25s_ease-out] flex-col gap-[18px] px-4 pt-[26px] pb-16 sm:px-8 xl:px-16"
      >
        {PAGES[route]()}
      </main>
    </div>
  )
}
