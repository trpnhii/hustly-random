import type { ReactNode } from 'react'
import { Avatar, Button, Card, Columns, DemoNotice, Divider, Heading, Label, Muted, PageHeader, Spacer, Tag, Tags, Title } from '../components/ui'
import { useStore } from '../store'
import { TeamGrid } from './Competitions'

type AvatarColor = 'green' | 'amber' | 'purple' | 'blue' | 'pink'

export function TeamCard(props: {
  initials: string
  color: AvatarColor
  name: string
  meta: string
  lookingFor: string[]
  body: string
  status: ReactNode
  cta?: ReactNode
}) {
  return (
    <Card className="gap-3.5 p-5">
      <div className="flex items-center gap-3">
        <Avatar initials={props.initials} size={56} color={props.color} />
        <div className="flex min-w-0 flex-col gap-1">
          <Heading size={20}>{props.name}</Heading>
          <Muted small>{props.meta}</Muted>
        </div>
      </div>
      <Label>LOOKING FOR</Label>
      <Tags items={props.lookingFor} />
      <Muted>{props.body}</Muted>
      <Divider />
      <div className="flex min-h-[42px] items-center gap-2.5">
        {props.status}
        <Spacer />
        {props.cta}
      </div>
    </Card>
  )
}

function PersonCard(props: {
  initials: string
  color: AvatarColor
  name: string
  meta: string
  skills: string[]
  body: string
  footer: ReactNode
}) {
  return (
    <Card className="gap-[13px] p-5">
      <div className="flex items-center gap-3">
        <Avatar initials={props.initials} size={52} color={props.color} />
        <div className="flex min-w-0 flex-col gap-[5px]">
          <Heading size={20}>{props.name}</Heading>
          <Muted small>{props.meta}</Muted>
        </div>
      </div>
      <Tags items={props.skills} />
      <Muted>{props.body}</Muted>
      <Divider />
      <div className="flex min-h-[42px] flex-wrap items-center gap-2">{props.footer}</div>
    </Card>
  )
}

function MatchingHeader({ tab }: { tab: 'people' | 'teams' }) {
  return (
    <>
      <PageHeader
        title="Find your next team"
        subtitle="AI explains complementary skills instead of relying on keyword-only matches."
      />
      <div className="flex flex-wrap items-center gap-2.5">
        <Button label="People" variant={tab === 'people' ? 'active' : 'secondary'} to="people" />
        <Button label="Existing teams" variant={tab === 'teams' ? 'active' : 'secondary'} to="teams" />
        <Tag label="Campus Impact Challenge 2027" />
      </div>
      <Card inset className="gap-1.5 p-4">
        <Label>YOUR MATCH CONTEXT</Label>
        <Muted>
          Your strengths: strategy, research and pitching. Recommended complement: UI/UX and front-end development.
        </Muted>
      </Card>
    </>
  )
}

/* EN / 13 / people */
export function People() {
  return (
    <>
      <MatchingHeader tab="people" />
      <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-2">
        <PersonCard
          initials="LN"
          color="blue"
          name="Linh Nguyễn"
          meta="Product design · Demo profile"
          skills={['UI/UX', 'Figma']}
          body="Has prototype and user research experience, complementing your business and pitching skills."
          footer={
            <>
              <Tag label="Complementary skills" variant="success" />
              <Spacer />
              <Button label="View portfolio" to="personHome" />
            </>
          }
        />
        <PersonCard
          initials="MT"
          color="purple"
          name="Minh Trần"
          meta="Development · Demo profile"
          skills={['Front-end', 'React']}
          body="Strong implementation experience. Currently unavailable for this competition."
          footer={<Tag label="Unavailable" />}
        />
      </div>
      <DemoNotice />
    </>
  )
}

/* EN / 14 / teams */
export function Teams() {
  return (
    <>
      <MatchingHeader tab="teams" />
      <TeamGrid variant="teams" />
      <DemoNotice />
    </>
  )
}

/* EN / 15 / person  ·  EN / 16 / personInvited */
export function Person() {
  const { flags } = useStore()
  return (
    <>
      <PageHeader title="Teammate portfolio" subtitle="Review competition experience before inviting a teammate." />
      <Columns cols="lg:grid-cols-[860fr_434fr]">
        <Card className="gap-3.5 p-6">
          <div className="flex items-center gap-3.5">
            <Avatar initials="LN" size={76} color="blue" />
            <div className="flex min-w-0 flex-col items-start gap-[5px]">
              <Heading size={29} as="h2">
                Linh Nguyễn
              </Heading>
              <Muted>Product design student · Fictional demo profile</Muted>
              <Tag label="Open to teaming up" variant="success" />
            </div>
          </div>
          <Label>SKILLSETS</Label>
          <Tags items={['UI/UX', 'Figma', 'User research']} />
          <Label>COMPETITIONS & PROJECTS</Label>
          {[
            ['Campus Design Sprint', 'Demo experience · Product designer · Team prototype'],
            ['StudyBuddy Prototype', 'Demo project · Research and interaction design'],
          ].map(([title, meta]) => (
            <Card key={title} inset className="gap-[9px] p-3.5">
              <Title>{title}</Title>
              <Muted>{meta}</Muted>
            </Card>
          ))}
        </Card>
        <Card className="gap-3.5 p-[22px]">
          <div>
            <Tag label="Why AI matched you" variant="accent" />
          </div>
          <Heading size={24}>Complementary experience</Heading>
          <Muted>
            You bring business strategy and startup pitching. Linh brings user research and prototyping. Together, you can cover the business case and product demo.
          </Muted>
          {flags.invited ? (
            <>
              <div>
                <Tag label="Invitation sent" variant="success" />
              </div>
              <Muted>
                Your demo invitation includes the competition and your portfolio context. No real message was sent.
              </Muted>
            </>
          ) : (
            <>
              <div>
                <Button label="Invite to my team" to="set:invited:true:personInvited" />
              </div>
              <Muted small>Simulated invitation for this demo.</Muted>
            </>
          )}
          <div className="flex flex-col items-start gap-3.5">
            <Button label="Back to people" variant="secondary" to="people" />
            <Button label="View existing teams" variant="secondary" to="teams" />
          </div>
        </Card>
      </Columns>
    </>
  )
}

/* EN / 17 / team  ·  EN / 18 / teamJoined */
export function Team() {
  const { flags } = useStore()
  return (
    <>
      <PageHeader
        title="Team details"
        subtitle="Check what the team needs and how your experience fits before requesting to join."
      />
      <Columns cols="lg:grid-cols-[860fr_434fr]">
        <Card className="gap-3.5 p-6">
          <div className="flex items-center gap-3.5">
            <Avatar initials="IF" size={74} color="green" />
            <div className="flex min-w-0 flex-col items-start gap-[5px]">
              <Heading size={29} as="h2">
                Impact Foundry
              </Heading>
              <Muted>2/4 members · Fictional demo team</Muted>
              <Tag label="Recruiting" variant="success" />
            </div>
          </div>
          <Label>LOOKING FOR</Label>
          <Tags items={['Business strategy', 'Pitching']} />
          <Label>CURRENT MEMBERS</Label>
          {[
            ['AP', 'An Phạm', 'UI/UX'],
            ['HL', 'Huy Lê', 'Front-end'],
          ].map(([initials, name, skill]) => (
            <Card key={name} inset className="p-3.5">
              <div className="flex items-center gap-2.5">
                <Avatar initials={initials} size={38} color="purple" />
                <Title size={16}>{name}</Title>
                <Tag label={skill} />
              </div>
            </Card>
          ))}
        </Card>
        <Card className="gap-3.5 p-[22px]">
          <div>
            <Tag label="Strong match" variant="success" />
          </div>
          <Heading size={23}>Your contribution</Heading>
          <Muted>
            Your TISPA finalist and SponsorFlow experience covers business-case development and pitching. Existing members cover design and engineering.
          </Muted>
          {flags.joined ? (
            <>
              <div>
                <Tag label="Join request sent" variant="success" />
              </div>
              <Muted>Demo request pending team approval. No real application was sent.</Muted>
            </>
          ) : (
            <div>
              <Button label="Request to join" to="set:joined:true:teamJoined" />
            </div>
          )}
          <div>
            <Button label="Back to teams" variant="secondary" to="teams" />
          </div>
        </Card>
      </Columns>
    </>
  )
}
