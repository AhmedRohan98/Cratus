import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import type { SolutionPageData } from "@/lib/solutionPages";

function ProductComparison({ products }: { products: SolutionPageData["products"] }) {
  const specs = products.map((product) => new Map(product.specs));
  const labels = [...new Set(products.flatMap((product) => product.specs.map(([label]) => label)))];

  return (
    <>
      <h2 className="font-display text-2xl font-semibold text-steel">Compare the enclosures</h2>
      <table className="mt-5 w-full table-fixed border-collapse text-left text-xs leading-relaxed sm:text-sm">
        <caption className="sr-only">Smart City enclosure specifications</caption>
        <thead className="border-y border-steel/20 text-steel">
          <tr>
            <th scope="col" className="w-[27%] py-3 pr-2 align-bottom sm:w-1/4 sm:pr-5">Specification</th>
            {products.map((product) => (
              <th key={product.title} scope="col" className="px-2 py-3 align-top sm:px-5 sm:py-5">
                <span className="block font-display text-sm leading-snug sm:text-xl">{product.title}</span>
                <span className="mt-2 block font-normal text-muted">{product.description}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line border-b border-line">
          {labels.map((label) => (
            <tr key={label}>
              <th scope="row" className="py-3 pr-2 align-top font-medium text-muted [overflow-wrap:anywhere] sm:pr-5">{label}</th>
              {products.map((product, index) => (
                <td key={product.title} className="px-2 py-3 align-top text-steel sm:px-5">
                  {specs[index].get(label) ?? <span aria-label="Not specified">—</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export function SolutionDetailPage({ page }: { page: SolutionPageData }) {
  return (
    <>
      <header className="border-b border-line bg-surface-elevated pt-28 pb-9 md:pt-32 md:pb-11">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">Our Solutions</p>
            <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight text-steel md:text-6xl">
              {page.title}
            </h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted md:text-lg">{page.description}</p>
          </div>
        </div>
      </header>

      <Section tone="surface" className="py-10! md:py-14!">
        <div className="mx-auto max-w-5xl">
          {page.products.length > 1 ? (
            <ProductComparison products={page.products} />
          ) : page.products.map((product) => (
            <article key={product.title}>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-steel md:text-3xl">
                {product.title}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{product.description}</p>
              <h3 className="mt-8 text-sm font-semibold text-steel">Specifications</h3>
              <dl className="mt-3 grid grid-cols-1 gap-x-10 border-t border-steel/20 sm:grid-cols-2">
                {product.specs.map(([label, value]) => (
                  <div key={label} className="border-b border-line py-3.5">
                    <dt className="text-xs text-muted">{label}</dt>
                    <dd className="mt-1 text-sm leading-snug font-semibold text-steel">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
          <div className="mt-8">
            <Button href="/request-a-meeting">Schedule a Meeting</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
