import { FiClock } from 'react-icons/fi'

/**
 * ProductCard
 *
 * A Commerce product in a listing: certifications, books, courses and
 * workshops, with the price and the member price. See the Product Card
 * guidance on the Content components page.
 *
 * band     a playbook gradient class by product type (certification
 *          ds-gradient-yellow-orange, book ds-gradient-navy-black, course or
 *          workshop ds-gradient-blue-navy)
 * apply    a certification: a link instead of Add to cart. applyLabel is
 *          Apply, or the renewal label for a renewal-only certification.
 */
export function ProductCard({ id, band, tag, cover, title, description, hours, was, price, member, formats, apply, applyLabel = 'Apply', applyHref = '#apply', href = '#product', headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  return (
    <article className="group ds-card relative flex flex-col overflow-hidden p-0">
      {/* The band: a playbook gradient by product type. A book's cover is its own image, laid over a
          taller band and rising out of it, so any cover works on it; books use navy, which few covers
          match, and the shadow keeps the cover's edge visible when one does. */}
      <div className={`relative overflow-hidden p-4 ${band} ${cover ? 'h-48' : 'h-20'}`}>
        {tag ? <span className="ds-tag bg-white text-[var(--color-text-primary)]">{tag}</span> : null}
        {cover ? (
          <img
            className="absolute left-1/2 top-6 w-32 -translate-x-1/2 translate-y-4 rounded-md shadow-ana-lg transition-transform duration-700 group-hover:translate-y-0 motion-reduce:transition-none"
            src={cover}
            alt=""
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-xl">
          <a className="no-underline after:absolute after:inset-0 hover:underline" href={href}>{title}</a>
        </Heading>
        <p className="mt-1 flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
          {hours ? <FiClock aria-hidden="true" size={16} /> : null}
          {description}
        </p>
        {/* mt-auto lines the prices up along the bottom of a row; pt-4 keeps a gap above them. */}
        <dl className="mt-auto flex flex-wrap gap-2 pt-4">
          <div className="rounded-card border-2 border-transparent bg-surface-muted px-3 py-2 text-center">
            <dt className="text-xs text-[var(--color-text-secondary)]">Price from</dt>
            <dd className="mt-1 text-2xl leading-none text-[var(--color-commerce-price)]">
              {was ? (
                <>
                  <del className="mb-1 block text-sm text-[var(--color-text-secondary)]"><span className="sr-only">Was </span>{was}</del>
                  <span className="text-[var(--color-commerce-sale)]"><span className="sr-only">Now </span>{price}</span>
                </>
              ) : price}
            </dd>
          </div>
          <div className="rounded-card border-2 border-[var(--color-border-success)] px-3 py-2 text-center">
            <dt className="text-xs text-[var(--color-text-secondary)]">Member price</dt>
            <dd className="mt-1 text-2xl font-bold leading-none text-[var(--color-text-success)]">{member}</dd>
          </div>
        </dl>
        {/* A certification needs an application, so Apply is a link; everything else goes in the cart. */}
        {apply ? (
          <a className="ds-button ds-button-secondary relative z-10 mt-4" href={applyHref}>{applyLabel}</a>
        ) : (
          // When the card is too narrow for both, the select takes its own row and the button fills the next.
          <form className="relative z-10 mt-4 flex flex-wrap gap-2" onSubmit={event => event.preventDefault()}>
            {formats ? (
              <>
                <label className="sr-only" htmlFor={`${id}-format`}>Format</label>
                <select className="ds-field flex-[1_1_8rem] py-2" id={`${id}-format`} defaultValue={formats[0]}>
                  {formats.map(format => <option key={format}>{format}</option>)}
                </select>
              </>
            ) : null}
            <button className="ds-button ds-button-secondary flex-auto" type="submit">Add to cart</button>
          </form>
        )}
      </div>
    </article>
  )
}

// One column per product count, up to four, so the cards share the row rather
// than staying narrow beside empty columns. --product-columns is the product
// count (two at least, so a lone card takes half the row). Each column is at
// least 16rem, so a narrow container drops to two, then one. The minimum is a
// hair under an exact Nth (100%/N less the gap) so rounding cannot lose one.
const columns = { 2: '[--product-columns:2]', 3: '[--product-columns:3]', 4: '[--product-columns:4]' }

export function ProductCardGrid({ products, headingLevel = 3 }) {
  return (
    <div className={`grid grid-cols-[repeat(auto-fill,minmax(max(16rem,calc(100%_/_var(--product-columns)_-_1.25rem)),1fr))] gap-5 ${columns[Math.min(4, Math.max(2, products.length))]}`}>
      {products.map(product => <ProductCard headingLevel={headingLevel} key={product.id} {...product} />)}
    </div>
  )
}
