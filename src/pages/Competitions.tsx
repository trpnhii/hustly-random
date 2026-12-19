import { Avatar, Button, Card, Columns, DemoNotice, Divider, Heading, Label, Muted, PageHeader, Spacer, Tag, Tags } from '../components/ui'
import { useStore } from '../store'
import { TeamCard } from './Teams'

/* EN / 00 / Competition pool */
export function Pool() {
  const { t } = useStore()
  return (
    <>
      <div className="flex flex-col gap-[18px]">
        <p className="text-xs font-semibold text-muted">{t('Team matching · open · Demo competition')}</p>
        <h1 className="font-display text-[33px] font-extrabold leading-[1.35]">{t('Campus Impact Challenge 2027')}</h1>
      </div>
      <div className="grid grid-cols-1 items-start gap-[18px] md:grid-cols-2 xl:grid-cols-3">
        <Card className="gap-3 p-[22px]">
          <div className="flex items-center gap-[9px]">
            <Label>TEAM MATCHING</Label>
            <Spacer />
            {/* round progress: step 1 of 6 */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className={`h-[5px] w-[18px] rounded-[3px] ${i === 0 ? 'bg-green' : 'bg-line'}`} />
            ))}
          </div>
          <Heading size={26} as="h2">
            Team up & apply
          </Heading>
          <Muted>Find teammates before registration closes.</Muted>
          <div>
            <Tag label="AI-powered team matching" variant="accent" />
          </div>
          <div className="flex flex-col items-start gap-3">
            <Button label="Team match" to="people" />
            <Button label="View existing teams" variant="secondary" to="teams" />
          </div>
        </Card>
        <Card className="gap-[13px] p-[22px]">
          <Label>MY COMPETITION PORTFOLIO</Label>
          <div className="flex items-center gap-3">
            <Avatar initials="VY" />
            <div className="flex flex-col gap-1">
              <Heading size={22}>Vy Yang</Heading>
              <PortfolioStatus />
            </div>
          </div>
          <Heading size={22}>Build your profile once</Heading>
          <Muted>Import relevant competition experience with AI and reuse it across teams.</Muted>
          <div>
            <PortfolioCta />
          </div>
        </Card>
        <Card className="gap-3 p-[22px]">
          <Label>ANNOUNCEMENTS</Label>
          <Heading size={20}>No announcements yet</Heading>
          <Muted>Save the competition to keep track of updates and upcoming opportunities.</Muted>
          <div>
            <Button label="View competition" variant="secondary" to="contestHome" />
          </div>
        </Card>
      </div>
      <Divider />
      <div className="flex flex-wrap items-center gap-3">
        <Heading size={25} as="h2">
          All teams in the pool
        </Heading>
        <Spacer />
        <Tag label="2 of 2 teams" />
        <Button label="Recommended people" variant="secondary" to="people" />
      </div>
      <TeamGrid variant="pool" />
      <DemoNotice />
    </>
  )
}

function PortfolioStatus() {
  const { flags } = useStore()
  return <Muted>{flags.imported ? 'Portfolio saved' : 'Profile not yet set up'}</Muted>
}

function PortfolioCta() {
  const { flags } = useStore()
  return flags.imported ? (
    <Button label="My competition portfolio" to="home" />
  ) : (
    <Button label="Create competition portfolio" to="start" />
  )
}

export function TeamGrid({ variant }: { variant: 'pool' | 'teams' }) {
  return (
    <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-2">
      <TeamCard
        initials="IF"
        color="green"
        name="Impact Foundry"
        meta="2/4 members · Recruiting"
        lookingFor={['Business strategy', 'Pitching']}
        body={
          variant === 'pool'
            ? 'Open positions for a business-focused member. View the team and its AI fit.'
            : 'Two members with UI/UX and engineering skills are searching for someone to develop the business case.'
        }
        status={<Tag label="Strong match" variant="success" />}
        cta={<Button label="Get to know" to="teamHome" />}
      />
      <TeamCard
        initials="CC"
        color="amber"
        name="Campus Collective"
        meta="4/4 members · Full"
        lookingFor={['Research', 'Marketing']}
        body="This sample team is already at full capacity."
        status={<Tag label="Full" />}
      />
    </div>
  )
}

/** Recommended competition summary card (Discover & Saved). */
function CompetitionCard({ saved }: { saved?: boolean }) {
  return (
    <Card className="gap-3 p-[22px]">
      <div className="flex items-center gap-2.5">
        <Avatar initials="CI" size={54} color="green" />
        <div className="flex min-w-0 flex-col gap-[5px]">
          <Heading size={22} as="h2">
            Campus Impact Challenge 2027
          </Heading>
          <Muted small>Business / social innovation · Demo competition</Muted>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-[7px]">
        <Tag label="Strong match" variant="success" />
        <Tag label="Team of 3–4" />
        {saved && <Tag label="Saved" variant="accent" />}
      </div>
      <Muted>Create a practical solution for a campus sustainability or social impact challenge.</Muted>
      <Divider />
      <Label>WHY IT FITS YOU</Label>
      <Muted>Your SponsorFlow pitch experience and research skills fit the business-case and impact criteria.</Muted>
      <div className="flex flex-wrap items-center gap-2.5">
        {saved ? (
          <>
            <Button label="View details" to="contestHome" />
            <Button label="Remove from saved" variant="secondary" to="set:saved:false:savedEmpty" />
          </>
        ) : (
          <>
            <Button label="View competition & match" to="contestHome" />
            <Button label="My saved competitions" variant="secondary" to="savedHome" />
          </>
        )}
      </div>
    </Card>
  )
}

/* EN / 07 / discover */
export function Discover() {
  return (
    <>
      <PageHeader
        title="Discover competitions"
        subtitle="Explore recommended competitions based on your portfolio, not just keywords."
      />
      <div className="flex flex-wrap items-center gap-2.5">
        <Tag label="For you" variant="success" />
        <Tag label="Business" />
        <Tag label="Social innovation" />
        <Tag label="Team competition" />
      </div>
      <Columns cols="lg:grid-cols-[850fr_444fr]">
        <CompetitionCard />
        <Card className="gap-3.5 p-[22px]">
          <div>
            <Tag label="AI made this pick" variant="accent" />
          </div>
          <Heading size={23}>Why this recommendation?</Heading>
          <Muted>AI compares competition criteria with your confirmed portfolio, past roles and strengths.</Muted>
          <Divider />
          <Label>MATCHED EVIDENCE</Label>
          <div className="flex flex-col items-start gap-3.5">
            <Tag label="TISPA 2026 · Top 15" variant="success" />
            <Tag label="SponsorFlow" />
            <Tag label="Research & pitching" />
          </div>
          <Divider />
          <Label>SKILLS TO ADD</Label>
          <Tags items={['UI/UX', 'Front-end']} />
          <div>
            <Button label="Find complementary teammates" variant="secondary" to="people" />
          </div>
        </Card>
      </Columns>
      <DemoNotice />
    </>
  )
}

/* EN / 08 / contest  ·  EN / 09 / contestSaved */
export function Contest() {
  const { flags } = useStore()
  const saved = flags.saved
  return (
    <>
      <PageHeader
        title="Campus Impact Challenge 2027"
        subtitle="Competition details · Example personalised recommendation"
      />
      <Columns cols="lg:grid-cols-[850fr_444fr]">
        <div className="flex flex-col gap-3.5">
          <Card className="gap-3.5 p-[22px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <Tag label="Demo competition" variant="accent" />
              <Tag label="Strong match" variant="success" />
            </div>
            <Heading size={25} as="h2">
              Build a solution for a real campus challenge
            </Heading>
            <Muted>
              Propose and pitch a solution addressing sustainability or social impact. Teams combine business planning, research, prototyping and storytelling.
            </Muted>
            <Divider />
            <Label>SAMPLE REQUIREMENTS</Label>
            <Tags items={['Business case', 'Prototype', 'Team pitch']} />
            <div className="flex flex-wrap items-center gap-3">
              {saved ? (
                <Button label="Saved • Remove" variant="secondary" to="set:saved:false:contest" />
              ) : (
                <Button label="Save competition" to="set:saved:true:contestSaved" />
              )}
              <Button label="View team matches" variant="secondary" to="people" />
            </div>
          </Card>
          <Card className="gap-2.5 p-[22px]">
            <Heading size={21} as="h2">
              AI match reasoning
            </Heading>
            {[
              ['Business planning', 'SponsorFlow demonstrates business-model thinking.'],
              ['Pitching & teamwork', 'Your TISPA finalist experience supports this criterion.'],
            ].map(([title, body]) => (
              <ReasonRow key={title} title={title} body={body} />
            ))}
          </Card>
        </div>
        <Card className="gap-3.5 p-[22px]">
          <div>
            <Tag label="Skill gap" variant="warning" />
          </div>
          <Heading size={23}>What your team still needs</Heading>
          <Muted>
            AI recommends teammates who can build a clickable prototype and translate the solution into a polished user experience.
          </Muted>
          <Tags items={['UI/UX', 'Front-end']} />
          <div className="flex flex-col items-start gap-3.5">
            <Button label="Find people" to="people" />
            <Button label="Find existing teams" variant="secondary" to="teams" />
            {saved && <Button label="Open saved competitions" variant="secondary" to="savedHome" />}
          </div>
        </Card>
      </Columns>
      <DemoNotice />
    </>
  )
}

function ReasonRow({ title, body }: { title: string; body: string }) {
  const { t } = useStore()
  return (
    <div className="flex items-center gap-3">
      <Tag label="Matched" variant="success" />
      <div className="flex min-w-0 flex-col gap-[3px]">
        <p className="text-[15px] font-semibold text-text">{t(title)}</p>
        <Muted>{body}</Muted>
      </div>
    </div>
  )
}

/* EN / 10 savedEmpty · 11 savedList · 12 savedAlerts */
export function Saved() {
  const { flags } = useStore()
  return (
    <>
      <PageHeader
        title="Saved competitions"
        subtitle="Keep track of opportunities you are interested in. Saving is not the same as participation."
      />
      {flags.saved ? (
        <Columns cols="lg:grid-cols-[850fr_444fr]">
          <CompetitionCard saved />
          <Card className="gap-3.5 p-[22px]">
            <Label>NOTIFICATIONS</Label>
            <Heading size={24}>Competition reminders</Heading>
            <Muted>Choose whether you receive reminders about your saved competitions.</Muted>
            {flags.reminder ? (
              <>
                <div>
                  <Tag label="Reminders on" variant="success" />
                </div>
                <div>
                  <Button label="Turn off reminders" to="set:reminder:false:savedList" />
                </div>
              </>
            ) : (
              <>
                <div>
                  <Tag label="Reminders off" />
                </div>
                <div>
                  <Button label="Turn on reminders" to="set:reminder:true:savedAlerts" />
                </div>
              </>
            )}
            <Muted small>Demo preference only; no real notifications sent.</Muted>
          </Card>
        </Columns>
      ) : (
        <Card className="gap-4 p-[30px]">
          <div>
            <Tag label="Nothing saved yet" />
          </div>
          <Heading size={28} as="h2">
            Build your competition watchlist
          </Heading>
          <Muted>
            Save relevant competitions from Discover and return to them here. You choose whether to receive reminders.
          </Muted>
          <div>
            <Button label="Explore competitions" to="discover" />
          </div>
        </Card>
      )}
    </>
  )
}
