import { ImagePlaceholder } from './NewsCard'

/**
 * Long-form article body, for News Article and other long reads.
 *
 * Body text 18px on a 30px line, at most 720px wide (about 70 characters a
 * line), with 20px between paragraphs. The release opens with a dateline in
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
export function ArticleBody({ children }) {
  return (
    <div className="flex w-full max-w-[45rem] flex-col gap-5 text-lg leading-[1.875rem] [&_p]:leading-[1.875rem]">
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
