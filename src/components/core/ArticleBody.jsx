import { ImagePlaceholder } from './NewsCard'

/**
 * Long-form article body, for News Article and other long reads.
 *
 * Body text 18px on a 30px line, at most 720px wide (about 70 characters a
 * line), with 20px between paragraphs. Section headings are H2 (at the H3
 * size) and H3 (20px); lists keep their markers. The release opens with a dateline in
 * bold at the start of the first paragraph, written as it should appear
 * ("LEUVEN, Belgium —"). Rich text from the CMS goes inside; pasted font
 * families and sizes are stripped on save, so everything inherits these rules.
 *
 * Usage:
 *   <ArticleBody>
 *     <p><ArticleDateline>LEUVEN, Belgium —</ArticleDateline> The American Nurses ...</p>
 *     <Quote variant="pull" ... />
 *     <ArticleFigure image={...} caption="..." credit="KU Leuven" />
 *   </ArticleBody>
 */
// tone 'hub' sets section headings in the Content Hub heading colour (Nurses
// Green), as on NursingWorld resource pages. Both levels stay large text
// (H2 30px+, H3 20px bold), which green needs (3.68:1).
const headingTones = {
  brand: '[&>h2]:text-[var(--color-text-brand)]',
  hub: '[&>h2]:text-[var(--component-hub-heading)] [&>h3]:text-[var(--component-hub-heading)]',
}

export function ArticleBody({ children, tone = 'brand' }) {
  return (
    <div className={[
      'flex w-full max-w-[45rem] flex-col gap-5 text-lg leading-[1.875rem] [&_p]:leading-[1.875rem]',
      // Section headings inside the body: H2 at the H3 size, H3 at 20px, a little extra space above,
      // and scroll-mt so a table-of-contents link doesn't land under the sticky header.
      '[&>h2]:mt-6 [&>h2]:scroll-mt-24 [&>h2]:text-[length:var(--type-h3-size)] [&>h2]:leading-[var(--type-h3-line-height)]',
      headingTones[tone],
      '[&>h3]:mt-2 [&>h3]:scroll-mt-24 [&>h3]:text-xl [&>h3]:leading-[1.625rem] [&>h3]:font-bold',
      // Lists: markers back on (the reset removes them), indented, 8px between items.
      '[&>ol]:list-decimal [&>ul]:list-disc [&>ol]:pl-6 [&>ul]:pl-6 [&_li]:mt-2 [&_li]:pl-1',
    ].join(' ')}>
      {children}
    </div>
  )
}

export function ArticleDateline({ children }) {
  return <strong className="font-bold">{children} </strong>
}

/**
 * ArticleFigure: a photo with a caption and a credit below it. 8px corners;
 * caption 14px in secondary text. `wide` lets the lead figure run to 960px,
 * outside the body's measure. Alt text names the people and the event; the
 * caption stays as well.
 */
export function ArticleFigure({ image, caption, credit, wide = false, ratio = 'video' }) {
  const ratioClass = ratio === 'video' ? 'aspect-video' : 'aspect-[3/2]'
  return (
    <figure className={`flex w-full flex-col gap-2 ${wide ? 'max-w-[60rem]' : 'my-2'}`}>
      {image.src
        ? <img alt={image.alt} className={`w-full rounded-card object-cover ${ratioClass}`} src={image.src} />
        : <ImagePlaceholder alt={image.alt} className={`w-full rounded-card ${ratioClass}`} />}
      {caption || credit ? (
        <figcaption className="text-sm leading-5 text-[var(--color-text-secondary)]">
          {caption}{credit ? ` Photo: ${credit}.` : null}
        </figcaption>
      ) : null}
    </figure>
  )
}

/**
 * Boilerplate: the "About [organization]" paragraphs at the end of a release,
 * below a 1px divider, in a smaller style than the body: headings 16px in
 * uppercase secondary text, paragraphs 16px. Each organization's text comes
 * from one shared CMS item.
 */
export function Boilerplate({ sections, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  return (
    <section aria-label="About the organizations" className="mt-4 flex flex-col gap-3 border-t border-[var(--color-border-default)] pt-6 text-base">
      {sections.map(({ heading, body }, index) => (
        <div className={`flex flex-col gap-3 ${index ? 'mt-2' : ''}`} key={heading}>
          <Heading className="text-base leading-6 font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">{heading}</Heading>
          <p className="leading-6">{body}</p>
        </div>
      ))}
    </section>
  )
}
