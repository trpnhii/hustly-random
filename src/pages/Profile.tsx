import { Avatar, Button, Card, Columns, Divider, Heading, Label, Muted, PageHeader, Spacer, Tag, Tags, Title } from '../components/ui'
import { useStore } from '../store'

/** Vy Yang's profile card (used on portfolio and sharing screens). */
function ProfileCard() {
  return (
    <Card className="gap-3.5 p-5">
      <div className="flex items-center gap-3.5">
        <Avatar initials="VY" size={68} />
        <div className="flex min-w-0 flex-col gap-[5px]">
          <Heading size={24}>Vy Yang</Heading>
          <Muted>Global Business & Economics • FH Aachen</Muted>
          <Muted small>Aachen, Germany</Muted>
        </div>
      </div>
      <Divider />
      <Label>SKILLS</Label>
      <Tags items={['Strategy', 'Research', 'Pitching', 'Operations']} />
      <Divider />
      <Label>ABOUT</Label>
      <Muted>
        Business student interested in entrepreneurship, operations and technology. Competition experience in startup problem-solving and pitching.
      </Muted>
    </Card>
  )
}

/* EN / 06 / portfolio */
export function Portfolio() {
  return (
    <>
      <PageHeader
        title="My competition portfolio"
        subtitle="Reuse your verified-by-you history in team matching and personalised competition recommendations."
      />
      <Columns cols="lg:grid-cols-[896fr_398fr]">
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <Tag label="Portfolio saved" variant="success" />
            <Spacer />
            <Button label="Review / edit" variant="secondary" to="review" />
            <Button label="Sharing settings" variant="secondary" to="shareHome" />
          </div>
          <Card className="gap-2.5 p-[18px]">
            <div className="flex items-center gap-2.5">
              <Heading size={21} as="h2">
                Competition experience
              </Heading>
              <Spacer />
              <Tag label="2 entries" />
            </div>
            <Divider />
            <div className="flex items-center gap-3">
              <Avatar initials="TI" color="purple" />
              <div className="flex min-w-0 flex-col gap-1">
                <Title>TISPA 2026</Title>
                <Muted>SponsorFlow • Business case & pitch • National finalist</Muted>
                <Muted small>2026 · Startup / social impact</Muted>
              </div>
              <Spacer />
              <Tag label="Top 15" variant="success" />
            </div>
            <Divider />
            <div className="flex items-center gap-3">
              <Avatar initials="RH" color="blue" />
              <div className="flex min-w-0 flex-col gap-1">
                <Title size={16}>Random_HACK@HUSTLY 2026</Title>
                <Muted>AI Competition Portfolio · Product concept & founder memo</Muted>
              </div>
              <Spacer />
              <Tag label="In progress" variant="accent" />
            </div>
          </Card>
          <Card className="gap-2.5 p-[18px]">
            <Heading size={21} as="h2">
              Projects
            </Heading>
            <div className="flex items-center gap-3">
              <Avatar initials="SF" />
              <div className="flex min-w-0 flex-col gap-1">
                <Heading size={20}>SponsorFlow</Heading>
                <Muted>Startup concept · sponsor reporting, receipt tracking and budget checks</Muted>
              </div>
            </div>
          </Card>
          <Card className="gap-2 p-[18px]">
            <Label>OTHER RECOGNITION</Label>
            <Title size={16}>DAAD-Preis FH Aachen 2026</Title>
            <Muted small>Academic and international engagement recognition, separate from competition results.</Muted>
          </Card>
        </div>
        <div className="flex flex-col gap-3.5">
          <ProfileCard />
          <Card className="gap-[11px] p-[22px]">
            <div>
              <Tag label="AI Recommendations" variant="accent" />
            </div>
            <Heading size={22}>Ready for the next contest?</Heading>
            <Muted>Discover opportunities and teammates whose skills complement yours.</Muted>
            <div className="flex flex-col items-start gap-[11px]">
              <Button label="Find my competitions" to="discover" />
              <Button label="Find teammates" variant="secondary" to="people" />
            </div>
          </Card>
        </div>
      </Columns>
    </>
  )
}

/* EN / 19 / share  ·  EN / 20 / shareOn */
export function Share() {
  const { flags } = useStore()
  const on = flags.shared
  return (
    <>
      <PageHeader title="Portfolio sharing" subtitle="Choose how your competition information is used by other people." />
      <Columns cols="lg:grid-cols-[850fr_444fr]">
        <Card className="gap-4 p-6">
          <Heading size={26} as="h2">
            Who can see your portfolio?
          </Heading>
          <Muted>
            Your private source files are never shared. Only the confirmed portfolio can be visible in team matching.
          </Muted>
          <Card inset className="gap-2.5 p-[18px]">
            <div>{on ? <Tag label="Sharing enabled" variant="success" /> : <Tag label="Private" />}</div>
            <Heading size={21}>{on ? 'Visible to matched teammates' : 'Only visible to you'}</Heading>
            <Muted>
              {on
                ? 'Matched users can review your confirmed competition profile.'
                : 'You are in control of who sees your competition experience.'}
            </Muted>
            <div>
              {on ? (
                <Button label="Make private" to="set:shared:false:share" />
              ) : (
                <Button label="Share with matched teammates" to="set:shared:true:shareOn" />
              )}
            </div>
          </Card>
          <div>
            <Button label="Back to portfolio" variant="secondary" to="home" />
          </div>
        </Card>
        <ProfileCard />
      </Columns>
    </>
  )
}
