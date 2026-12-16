/**
 * CtaBand
 *
 * A full-width band with an eyebrow, heading, one or two lines of copy and
 * one action: newsletter signups, partner programs (Healthy Nurse, Healthy
 * Nation), membership. Not dismissible, unlike PromoBanner, which is a thin
 * announcement strip. The action's label says where it goes.
 *
 * Variants: dark (navy, white text) and soft (light gray). On soft the eyebrow
 * is navy: the blue eyebrow is 4.23:1 on --color-background-soft.
 *
 * Usage:
 *   <CtaBand eyebrow="Newsletter" title="Stay ahead in nursing" action={{ label: 'Subscribe today', href: '/subscribe' }}>
 *     Get the latest nursing insights delivered to you.
 *   </CtaBand>
 */
export function CtaBand({ eyebrow, title, children, action, variant = 'dark', headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  const dark = variant === 'dark'
  return (
    <section aria-label={title} className={dark ? 'bg-surface-dark text-[var(--color-text-inverse)]' : 'bg-surface-soft'}>
      <div className="ds-container flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-12 md:py-14">
        <div className="max-w-[45rem]">
          {eyebrow ? <p className={`ds-eyebrow ${dark ? 'text-[var(--color-text-eyebrow-on-dark)]' : 'text-[var(--color-text-brand)]'}`}>{eyebrow}</p> : null}
          <Heading className={`mt-2 text-[length:var(--type-h4-size)] leading-[var(--type-h4-line-height)] font-bold md:text-[length:var(--type-h3-size)] md:leading-[var(--type-h3-line-height)] ${dark ? 'text-[var(--color-text-inverse)]' : 'text-[var(--color-text-brand)]'}`}>{title}</Heading>
          {children ? <p className="mt-3 text-lg">{children}</p> : null}
        </div>
        {action ? (
          <a
            className={dark
              ? 'ds-button bg-white text-[var(--color-text-brand)] hover:bg-[var(--color-background-info)] hover:text-[var(--color-text-brand)] visited:text-[var(--color-text-brand)]'
              : 'ds-button ds-button-primary'}
            href={action.href}
          >
            {action.label}
          </a>
        ) : null}
      </div>
    </section>
  )
}
