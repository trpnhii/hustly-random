import { Button, Card, Columns, Divider, Heading, Label, Muted, PageHeader, Spacer, Tag, Tags, Title, Avatar } from '../components/ui'
import { useStore } from '../store'

/* EN / 01 / start */
export function Start() {
  return (
    <>
      <PageHeader
        title="Your competition portfolio"
        subtitle="A competition-first profile that you can reuse every time you look for a team."
      />
      <Columns cols="lg:grid-cols-[820fr_474fr]">
        <Card className="gap-[18px] p-7">
          <div>
            <Tag label="AI Competition Portfolio" variant="accent" />
          </div>
          <Heading size={34} as="h2">
            Turn your experience into your next opportunity.
          </Heading>
          <Muted>
            Import from a CV or LinkedIn. AI organises your competition history, highlights relevant skills and finds opportunities where you can contribute.
          </Muted>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button label="Import with AI" to="import" />
            <Button label="Explore competitions" variant="secondary" to="discover" />
          </div>
        </Card>
        <Card className="gap-[13px] p-6">
          <Label>MY PORTFOLIO</Label>
          <div className="flex items-center gap-3">
            <Avatar initials="VY" size={60} />
            <div className="flex flex-col gap-[5px]">
              <Heading size={24}>Vy Yang</Heading>
              <Muted>FH Aachen</Muted>
            </div>
          </div>
          <Divider />
          <Heading size={20}>Not set up yet</Heading>
          <Muted>Add your competition history, achievements, roles and skills to improve team matching.</Muted>
          <div>
            <Tag label="Private by default" />
          </div>
        </Card>
      </Columns>
      <Heading size={21} as="h2">
        How it works
      </Heading>
      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
        {[
          ['01', 'Import', 'Only relevant experiences are extracted.'],
          ['02', 'Confirm', 'Approve your experience before it is saved.'],
          ['03', 'Match', 'Find contests and complementary teammates.'],
        ].map(([n, title, body]) => (
          <Card key={n} className="gap-2.5 p-5">
            <div>
              <Tag label={n} variant="accent" />
            </div>
            <Heading size={20}>{title}</Heading>
            <Muted>{body}</Muted>
          </Card>
        ))}
      </div>
    </>
  )
}

/* EN / 02 / import */
export function Import() {
  const sources = [
    {
      tag: 'PDF · DOCX',
      title: 'Import a CV',
      body: 'Use your existing CV. AI selects only the experience useful for competitions and teamwork.',
      box: 'Select CV file',
      cta: 'Choose demo CV',
      to: 'cv',
    },
    {
      tag: 'Public profile URL',
      title: 'Import LinkedIn',
      body: 'Use a profile link you provide. AI focuses on projects, skills, roles and competition experience.',
      box: 'Paste LinkedIn URL',
      cta: 'Use demo profile link',
      to: 'linkedin',
    },
  ]
  return (
    <>
      <PageHeader
        title="Build your portfolio with AI"
        subtitle="Choose a source. You can check the extracted information before it is saved."
      />
      <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
        {sources.map((s) => (
          <Card key={s.title} className="gap-[18px] p-[26px]">
            <div>
              <Tag label={s.tag} />
            </div>
            <Heading size={28} as="h2">
              {s.title}
            </Heading>
            <Muted>{s.body}</Muted>
            <Card inset className="gap-2 p-5">
              <Heading size={19}>{s.box}</Heading>
              <Muted>Clickable prototype — source selection is simulated.</Muted>
            </Card>
            <div>
              <Button label={s.cta} to={s.to} />
            </div>
          </Card>
        ))}
      </div>
      <Card className="gap-2.5 p-5">
        <Heading size={20}>Private until you choose to share</Heading>
        <Muted>
          We will ask you to check the extracted information, then save the portfolio. You can decide whether to share it with teammates later.
        </Muted>
        <div>
          <Button label="Back to portfolio" variant="secondary" to="home" />
        </div>
      </Card>
    </>
  )
}

/* EN / 03 / cv  ·  EN / 04 / linkedin */
export function SourceSelected({ source }: { source: 'cv' | 'linkedin' }) {
  const cv = source === 'cv'
  return (
    <>
      <PageHeader
        title="Import your experience"
        subtitle="Review the selected source before AI extracts competition-related information."
      />
      <Columns cols="lg:grid-cols-[842fr_452fr]">
        <Card className="gap-[18px] p-[26px]">
          <div>
            <Tag label="Step 1 of 2" variant="accent" />
          </div>
          <Heading size={25} as="h2">
            {cv ? 'CV selected' : 'LinkedIn source selected'}
          </Heading>
          <Card inset className="gap-3 p-[18px]">
            <Label>{cv ? 'PDF' : 'LINKEDIN PROFILE'}</Label>
            <Heading size={21}>{cv ? 'Vy_Yang_CV.pdf' : 'Vy Yang • Public profile'}</Heading>
            <Muted>
              {cv
                ? 'Demo CV based on your confirmed experience. No file was uploaded.'
                : 'https://de.linkedin.com/in/vyyang/de · Demo source, not a live fetch.'}
            </Muted>
            <div>
              <Tag label="Ready to analyse" variant="success" />
            </div>
          </Card>
          <Muted>
            AI will identify relevant competitions, roles, outcomes, projects and useful skills. You approve the extracted information before saving.
          </Muted>
          <div className="flex flex-wrap items-center gap-3">
            <Button label="Analyse with AI" to="review" />
            <Button label="Change source" variant="secondary" to="import" />
          </div>
        </Card>
        <DataControlCard />
      </Columns>
    </>
  )
}

function DataControlCard() {
  return (
    <Card className="gap-3 p-[22px]">
      <Label>YOUR DATA</Label>
      <Heading size={24}>You stay in control</Heading>
      <Muted>Only relevant information is included. Your source and portfolio are not published automatically.</Muted>
    </Card>
  )
}

function EntryRow({ title, meta, badge, badgeVariant = 'success' }: {
  title: string
  meta: string
  badge: string
  badgeVariant?: 'success' | 'accent'
}) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex min-w-0 flex-col gap-[3px]">
        <Title>{title}</Title>
        <Muted>{meta}</Muted>
      </div>
      <Spacer />
      <Tag label={badge} variant={badgeVariant} />
    </div>
  )
}

/* EN / 05 / review */
export function Review() {
  const { t } = useStore()
  return (
    <>
      <PageHeader
        title="Review AI-extracted information"
        subtitle="Confirm the facts before saving. Only competition-relevant information appears here."
      />
      <Columns cols="lg:grid-cols-[854fr_440fr]">
        <div className="flex flex-col gap-3.5">
          <Card className="gap-[9px] p-[18px]">
            <div className="flex flex-wrap items-center gap-3">
              <Tag label="Step 2 of 2" variant="accent" />
              <Spacer />
              <Tag label="AI extraction complete" variant="success" />
            </div>
            <Heading size={21} as="h2">
              Competition experience
            </Heading>
            <Divider />
            <EntryRow title="TISPA 2026" meta="SponsorFlow · Business case & pitch · National finalist" badge="Top 15" />
            <Divider />
            <EntryRow
              title="Random_HACK@HUSTLY 2026"
              meta="AI Competition Portfolio · Product concept & founder memo"
              badge="In progress"
            />
          </Card>
          <Card className="gap-2.5 p-[18px]">
            <Heading size={21} as="h2">
              Project & skills
            </Heading>
            <Title size={18}>SponsorFlow</Title>
            <Muted>Sponsor reporting and budget tracking concept for social-impact projects.</Muted>
            <Tags items={['Strategy', 'Research', 'Pitching', 'Operations']} />
          </Card>
          <Card className="gap-[7px] p-[18px]">
            <Label>OTHER RECOGNITION (NOT A COMPETITION PRIZE)</Label>
            <Title>DAAD-Preis FH Aachen 2026</Title>
            <Muted>Keep as a separate recognition.</Muted>
          </Card>
        </div>
        <Card className="gap-3.5 p-[22px]">
          <div>
            <Tag label="Needs your approval" variant="warning" />
          </div>
          <Heading size={25} as="h2">
            Does this look right?
          </Heading>
          <Muted>
            This is a demo extraction from your known experience. It does not claim additional awards or placements.
          </Muted>
          <Divider />
          <Label>WHAT WILL BE SAVED</Label>
          {[
            ['Competition entries', '2'],
            ['Project', '1'],
            ['Recognition', '1'],
          ].map(([k, n]) => (
            <div key={k} className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-muted">{t(k)}</span>
              <Spacer />
              <Tag label={n} />
            </div>
          ))}
          <div className="flex flex-col items-start gap-3.5">
            <Button label="Confirm & save portfolio" to="set:imported:true:portfolio" />
            <Button label="Change source" variant="secondary" to="import" />
          </div>
          <Muted small>No live data is transmitted.</Muted>
        </Card>
      </Columns>
    </>
  )
}
