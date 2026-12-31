import { SectionTitle } from "@/components/cosmic/ui";
import { CODEPENDENCY_SLUG, experientialInventory } from "@/lib/tests/experiential-inventories";

export function ExperientialInventoryEducation({
  slug,
  showFaq,
}: {
  slug: string;
  showFaq: boolean;
}) {
  const inventory = experientialInventory(slug);
  if (!inventory) return null;
  return (
    <>
      <section className="panel mt-8 space-y-4 p-6 sm:p-8">
        <h2 className="font-display text-xl text-gold">Explore this reflection in context</h2>
        <ul className="space-y-2 text-sm">
          {inventory.reading.map(([href, label]) => (
            <li key={href}>
              <a className="text-primary underline" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <h3 className="font-display text-lg text-gold">Support resources</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{inventory.support}</p>
        <ul className="space-y-2 text-sm">
          <li>
            <a className="text-primary underline" href="/therapy">
              Explore therapy guides
            </a>
          </li>
          <li>
            <a className="text-primary underline" href="https://findtreatment.gov/">
              FindTreatment.gov (U.S. treatment directory)
            </a>
          </li>
          {slug === CODEPENDENCY_SLUG && (
            <li>
              <a
                className="text-primary underline"
                href="https://www.thehotline.org/what-is-a-safety-plan/"
              >
                National Domestic Violence Hotline: confidential safety planning (U.S.)
              </a>
            </li>
          )}
        </ul>
        <p className="text-xs text-muted-foreground">
          For an immediate emergency, contact local emergency services.
        </p>
        <div className="space-y-3 border-t border-border pt-4">
          <h3 className="font-display text-lg text-gold">Academic foundations</h3>
          {inventory.references.map(([label, href]) => (
            <p key={href} className="text-xs leading-relaxed text-muted-foreground">
              <a className="text-primary underline" href={href}>
                {label}
              </a>
            </p>
          ))}
          <p className="text-xs text-muted-foreground">
            These publications inform the conceptual framework, rather than validating this original
            item bank.
          </p>
        </div>
      </section>
      {showFaq && (
        <section className="panel mt-8 p-6 sm:p-8">
          <SectionTitle kicker="COMMON QUESTIONS">Frequently Asked Questions</SectionTitle>
          <div className="mt-5 divide-y divide-primary/15">
            {inventory.faq.map(({ question, answer }) => (
              <details key={question} className="py-4">
                <summary className="cursor-pointer text-sm font-medium text-gold">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
