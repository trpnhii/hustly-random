import type { ReactNode } from 'react'
import { useStore } from '../store'

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/* ---------- Buttons (Hustly / primary · secondary · tab · active) ---------- */

type ButtonVariant = 'primary' | 'secondary' | 'tab' | 'active'

const BUTTON: Record<ButtonVariant, string> = {
  primary: 'h-[42px] px-[18px] rounded-[22px] bg-white text-black hover:bg-white/85',
  secondary:
    'h-[42px] px-4 rounded-[22px] bg-surface2 text-text border border-line hover:border-muted/60 hover:bg-[#28292d]',
  tab: 'h-10 px-3.5 rounded-[20px] bg-bar text-muted hover:text-text hover:bg-surface',
  active: 'h-10 px-3.5 rounded-[20px] bg-white text-black',
}

interface ButtonProps {
  /** English label; translated automatically. */
  label: string
  variant?: ButtonVariant
  /** Figma link target, e.g. `discover` or `set:saved:true:contestSaved`. */
  to?: string
  onClick?: () => void
  className?: string
}

export function Button({ label, variant = 'primary', to, onClick, className }: ButtonProps) {
  const { t, go } = useStore()
  return (
    <button
      type="button"
      onClick={onClick ?? (to ? () => go(to) : undefined)}
      aria-current={variant === 'active' ? 'page' : undefined}
      className={cx(
        'inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap text-sm font-semibold transition-colors',
        BUTTON[variant],
        className,
      )}
    >
      {t(label)}
    </button>
  )
}

/* ---------- Tags (Hustly / tag · success · accent · warning) ---------- */

type TagVariant = 'tag' | 'success' | 'accent' | 'warning'

const TAG: Record<TagVariant, string> = {
  tag: 'bg-surface2 text-text border border-line',
  success: 'bg-green-bg text-green',
  accent: 'bg-purple-bg text-purple',
  warning: 'bg-amber-bg text-amber',
}

export function Tag({ label, variant = 'tag' }: { label: string; variant?: TagVariant }) {
  const { t } = useStore()
  return (
    <span
      className={cx(
        'inline-flex h-7 shrink-0 items-center justify-center whitespace-nowrap rounded-[14px] px-2.5 text-xs font-semibold',
        TAG[variant],
      )}
    >
      {t(label)}
    </span>
  )
}

export function Tags({ items, variant }: { items: string[]; variant?: TagVariant }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((i) => (
        <Tag key={i} label={i} variant={variant} />
      ))}
    </div>
  )
}

/* ---------- Layout primitives ---------- */

export function Card({
  children,
  className,
  inset = false,
}: {
  children: ReactNode
  className?: string
  /** Nested card on surface2 (used inside other cards). */
  inset?: boolean
}) {
  return (
    <section
      className={cx(
        'flex flex-col rounded-[18px] border border-line',
        inset ? 'bg-surface2' : 'bg-surface',
        className,
      )}
    >
      {children}
    </section>
  )
}

export function Divider({ className }: { className?: string }) {
  return <hr className={cx('h-px w-full shrink-0 border-0 bg-line', className)} />
}

export function Spacer() {
  return <div className="min-w-0 flex-1" />
}

/** Uppercase eyebrow label: Inter Bold 12, muted. */
export function Label({ children }: { children: string }) {
  const { t } = useStore()
  return <p className="text-xs font-bold uppercase text-muted">{t(children)}</p>
}

/** Body copy: Inter Regular 14, muted. */
export function Muted({ children, small = false }: { children: string; small?: boolean }) {
  const { t } = useStore()
  return <p className={small ? 'text-xs font-semibold text-muted' : 'text-sm text-muted'}>{t(children)}</p>
}

/** Manrope ExtraBold heading. `size` is the Figma font size in px. */
export function Heading({
  children,
  size = 20,
  as: As = 'h3',
}: {
  children: string
  size?: number
  as?: 'h1' | 'h2' | 'h3' | 'h4'
}) {
  const { t } = useStore()
  return (
    <As className="font-display font-extrabold leading-[1.35] text-text" style={{ fontSize: size }}>
      {t(children)}
    </As>
  )
}

/** Inter Bold title for list entries (16–18px). */
export function Title({ children, size = 17 }: { children: string; size?: number }) {
  const { t } = useStore()
  return (
    <p className="font-bold text-text" style={{ fontSize: size }}>
      {t(children)}
    </p>
  )
}

/* ---------- Avatar ---------- */

const AVATAR_BG = {
  pink: 'bg-pink',
  green: 'bg-green-bg',
  purple: 'bg-purple-bg',
  amber: 'bg-amber-bg',
  blue: 'bg-blue-bg',
} as const

export function Avatar({
  initials,
  size = 48,
  color = 'pink',
}: {
  initials: string
  size?: number
  color?: keyof typeof AVATAR_BG
}) {
  return (
    <div
      aria-hidden
      className={cx(
        'flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white',
        AVATAR_BG[color],
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.37 * 100) / 100 }}
    >
      {initials}
    </div>
  )
}

/* ---------- Page scaffolding ---------- */

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  const { t } = useStore()
  return (
    <header className="flex flex-col gap-[18px]">
      <h1 className="font-display text-[32px] font-extrabold leading-[1.35]">{t(title)}</h1>
      <p className="text-sm text-muted">{t(subtitle)}</p>
    </header>
  )
}

export function DemoNotice() {
  const { t } = useStore()
  return (
    <div className="rounded-[18px] border border-line bg-surface2 p-[13px] text-xs font-semibold text-muted">
      {t(
        'DEMO DATA • Recommendations, profiles and actions shown below are illustrative. No live applications or messages are sent.',
      )}
    </div>
  )
}

/** Two-column row that stacks below `lg`. `cols` is a Tailwind grid-template value. */
export function Columns({ children, cols, className }: { children: ReactNode; cols: string; className?: string }) {
  return <div className={cx('grid grid-cols-1 items-start gap-[18px]', cols, className)}>{children}</div>
}

