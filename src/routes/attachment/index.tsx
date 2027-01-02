import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { ATTACHMENT_STYLES } from "@/lib/attachment-styles";

const faq = [
  [
    "Can you have more than one attachment style at the same time?",
    "Yes. Attachment anxiety and avoidance are continuous dimensions, so a person can show both tendencies and respond differently to different relationships. Someone may feel comfortable relying on a close friend but become anxious with an inconsistent romantic partner, or withdraw from a parent whose responses have historically felt intrusive.",
  ],
  [
    "Can your attachment style change in adulthood?",
    "Yes. Adult attachment shows both stability and change, and repeated experiences of reliable support, reflection and effective repair can gradually alter expectations of closeness. Change is not guaranteed by finding a secure partner, and temporary stress or an unsafe relationship can increase insecurity even after substantial progress.",
  ],
  [
    "What causes fearful-avoidant (disorganized) attachment?",
    "Adult fearful-avoidant patterns involve both elevated anxiety and avoidance and may develop through inconsistent, frightening or rejecting relational experiences, although no single childhood history determines an adult pattern. Infant disorganization is a distinct observational classification, not a synonym for adult fearful avoidance; neither label alone establishes trauma or abuse.",
  ],
  [
    "How do anxious and avoidant partners trigger each other?",
    "When one partner seeks reassurance under stress and the other seeks distance, each response can intensify the other person's sense of threat. The pursuer-distancer cycle can become self-reinforcing, but it is not inevitable: predictable reconnection, negotiated space and direct requests can interrupt the pattern without assigning blame.",
  ],
  [
    "Is an insecure attachment style a mental health disorder?",
    "No. Insecure attachment describes relational expectations and coping tendencies, not a psychiatric diagnosis, and many people with insecure patterns function well. Personality disorders involve enduring, pervasive patterns associated with clinically significant distress or impairment and require professional assessment; attachment questionnaires cannot establish or rule out those conditions.",
  ],
];
const comparisonRows = [
  [
    "Model of self & others",
    "Generally positive self and others",
    "More negative self, more positive others",
    "More positive self, more negative others",
    "More negative self and others",
  ],
  [
    "Primary relational trigger",
    "Actual threat or unresolved rupture",
    "Uncertainty, rejection or abandonment",
    "Pressure, intrusion or loss of autonomy",
    "Both rejection and perceived danger in closeness",
  ],
  [
    "Nervous system & coping strategy",
    "Flexible self-regulation and co-regulation",
    "Hyperactivation, protest or reassurance seeking",
    "Deactivation, withdrawal or minimizing needs",
    "Alternating approach and avoidance",
  ],
  [
    "Core growth & earned security focus",
    "Maintain reciprocity and repair",
    "Build self-trust and direct requests",
    "Practice safe dependence and disclosure",
    "Build safety, regulation and gradual trust",
  ],
];
const references = [
  "John Bowlby (1969). Attachment and Loss: Vol. 1. Attachment. Basic Books.",
  "Mary D. Salter Ainsworth, Mary C. Blehar, Everett Waters, & Sally Wall (1978). Patterns of Attachment: A Psychological Study of the Strange Situation. Lawrence Erlbaum.",
  "Mary Main & Judith Solomon (1986). Discovery of an insecure-disorganized/disoriented attachment pattern. In T. Berry Brazelton & Michael W. Yogman (Eds.), Affective Development in Infancy (pp. 95–124). Ablex.",
  "Cindy Hazan & Phillip Shaver (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511–524. https://doi.org/10.1037/0022-3514.52.3.511",
  "Kim Bartholomew & Leonard M. Horowitz (1991). Attachment styles among young adults: A test of a four-category model. Journal of Personality and Social Psychology, 61(2), 226–244. https://doi.org/10.1037/0022-3514.61.2.226",
  "Kelly A. Brennan, Catherine L. Clark, & Phillip R. Shaver (1998). Self-report measurement of adult attachment: An integrative overview. In J. A. Simpson & W. S. Rholes (Eds.), Attachment Theory and Close Relationships (pp. 46–76). Guilford Press.",
  "R. Chris Fraley, Marie E. Heffernan, Amanda M. Vicary, & Claudia C. Brumbaugh (2011). The Experiences in Close Relationships–Relationship Structures questionnaire: A method for assessing attachment orientations across relationships. Psychological Assessment, 23(3), 615–625. https://doi.org/10.1037/a0022898",
  "Glenn I. Roisman, Elizabeth A. Padrón, L. Alan Sroufe, & Byron Egeland (2002). Earned-secure attachment status in retrospect and prospect. Child Development, 73(4), 1204–1219. https://doi.org/10.1111/1467-8624.00467",
  "Mario Mikulincer & Phillip R. Shaver (2016). Attachment in Adulthood: Structure, Dynamics, and Change (2nd ed.). Guilford Press.",
];
const canonical = "https://www.cosmicdossier.com/attachment";

export const Route = createFileRoute("/attachment/")({
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": canonical + "#page",
              url: canonical,
              name: "Attachment Theory",
              description:
                "An educational guide to adult attachment anxiety, avoidance, four attachment styles and earned security.",
            },
            {
              "@type": "FAQPage",
              "@id": canonical + "#faq",
              mainEntity: faq.map(([question, answer]) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.cosmicdossier.com/",
                },
                { "@type": "ListItem", position: 2, name: "Attachment Theory", item: canonical },
              ],
            },
          ],
        }),
      },
    ],
    meta: [
      { title: "Attachment Theory — Cosmic Dossier" },
      {
        name: "description",
        content:
          "A deep, evidence-informed guide to attachment theory — how secure, anxious, dismissive avoidant and fearful-avoidant styles develop and show up in relationships.",
      },
      { property: "og:title", content: "Attachment Theory — Cosmic Dossier" },
      {
        property: "og:description",
        content:
          "How each attachment style develops and shows up in real relationships, with a path toward healing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AttachmentLanding,
});

function AttachmentLanding() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </Link>

        <div className="mt-10 max-w-3xl">
          <SectionTitle as="h1" kicker="The Dossier Files">
            Attachment Theory
          </SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Attachment theory describes the patterns we develop, starting in early childhood, for
            seeking closeness and handling its absence — patterns that carry forward, often
            unconsciously, into adult friendships, family relationships, work dynamics and romantic
            partnerships.
          </p>
        </div>

        <div className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">Where the theory comes from</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            British psychiatrist John Bowlby first proposed attachment theory in the 1950s, arguing
            that infants have an evolved need for proximity to a caregiver, not just for food and
            safety. Developmental psychologist Mary Ainsworth tested this directly in the 1970s with
            the "Strange Situation" — observing how infants responded to a caregiver leaving and
            returning — and from those responses identified the original secure, anxious and
            avoidant categories. Mary Main and Judith Solomon later identified a fourth pattern,
            fearful-avoidant (or disorganized) attachment, in the mid-1980s. In 1987, Cindy Hazan
            and Phillip Shaver extended the framework from infant-caregiver bonds into adult
            romantic relationships, and it's been a major thread in relationship research ever
            since.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            This section is educational, not a diagnostic tool. Attachment style exists on a
            spectrum, can differ somewhat across relationships, and can shift over time — especially
            through a securely attached relationship or through therapy. If any of this resonates
            strongly, a conversation with a therapist is a genuinely good next step, not just a
            fallback option.
          </p>
        </div>

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">
            The Two-Dimensional Model: Attachment Anxiety vs. Avoidance
          </h2>
          <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Modern adult attachment research treats insecurity as a matter of degree rather than
              membership in four fixed categories. Brennan, Clark, and Shaver (1998) organized
              self-reported romantic attachment around two continuous dimensions, and later work by
              Fraley and colleagues refined how these dimensions are measured across relationships.
              The two scores describe different tendencies, not opposite ends of one scale.
            </p>
            <p>
              Attachment anxiety reflects concern about a partner's availability, rejection or
              abandonment. When connection feels uncertain, higher anxiety may be associated with
              hyperactivation of the attachment system: heightened monitoring, repeated reassurance
              seeking, rumination or intensified bids for contact. These strategies can make sense
              in an unpredictable relationship, even when they become exhausting.
            </p>
            <p>
              Attachment avoidance reflects discomfort with depending on others, emotional
              disclosure or closeness. Higher avoidance may be associated with deactivation:
              minimizing attachment needs, redirecting attention away from distress or relying
              heavily on oneself. This is not necessarily a lack of feeling, nor is independence
              itself evidence of avoidance.
            </p>
            <p>
              Low anxiety and low avoidance broadly correspond to secure attachment; high anxiety
              and low avoidance to anxious attachment; low anxiety and high avoidance to dismissive
              avoidance; and high levels of both to fearful avoidance. These are approximate regions
              of a continuous map, not diagnostic thresholds. A person may occupy different regions
              with a romantic partner, parent or close friend because each relationship carries its
              own history of responsiveness, trust and safety.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-center gap-3 text-xs text-primary/80">
            <span className="tracking-cosmic">THE FOUR STYLES</span>
            <span className="h-px flex-1 bg-primary/20" />
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {ATTACHMENT_STYLES.map((style) => (
              <Link
                key={style.slug}
                to="/attachment/$slug"
                params={{ slug: style.slug }}
                className="panel group p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <h3 className="font-display text-xl text-foreground transition-colors group-hover:text-gold">
                  {style.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {style.tagline}
                </p>
                <span className="mt-4 inline-block text-xs text-primary">Read more →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">Comparing the Four Attachment Styles</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Bartholomew and Horowitz (1991) proposed four patterns based on models of self and
            others. These examples describe tendencies, not fixed nervous-system states or
            diagnostic criteria.
          </p>
          <div
            className="mt-4 overflow-x-auto"
            tabIndex={0}
            role="region"
            aria-label="Scrollable attachment style comparison"
          >
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <caption className="pb-3 text-left text-muted-foreground">
                Typical relational tendencies and growth priorities
              </caption>
              <thead>
                <tr className="border-b border-primary/20">
                  {[
                    "Dimension",
                    "Secure",
                    "Anxious",
                    "Dismissive-Avoidant",
                    "Fearful-Avoidant",
                  ].map((label) => (
                    <th key={label} scope="col" className="p-3 text-gold">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(([label, ...cells]) => (
                  <tr key={label} className="border-b border-border/60">
                    <th scope="row" className="p-3 align-top font-medium">
                      {label}
                    </th>
                    {cells.map((cell, index) => (
                      <td key={index} className="p-3 align-top text-muted-foreground">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Attachment in everyday relationships</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Explore how attachment patterns interact with emotional regulation, boundaries and
            communication in these practical psychology guides.
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "limerence-vs-love-psychology" }}
                className="text-primary underline"
              >
                Limerence vs. Love: The Neuroscience of Obsessive Infatuation
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "psychology-of-anthropomorphism-attachment-ai" }}
                className="text-primary underline"
              >
                Why we fall in love with machines: anthropomorphism, attachment, and AI
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "mentalization-based-treatment-mbt" }}
                className="text-primary underline"
              >
                Mentalization-Based Treatment (MBT): understanding minds under attachment stress
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "what-actually-happens-during-an-attachment-trigger" }}
                className="text-primary underline"
              >
                What happens during an attachment trigger
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "avoidance-vs-healthy-independence" }}
                className="text-primary underline"
              >
                Avoidance versus healthy independence
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "why-some-people-need-reassurance-constantly" }}
                className="text-primary underline"
              >
                Why some people need reassurance constantly
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "the-psychology-of-people-pleasing" }}
                className="text-primary underline"
              >
                The psychology of people-pleasing
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "the-pursuer-distancer-cycle-explained" }}
                className="text-primary underline"
              >
                The pursuer-distancer cycle explained
              </Link>
            </li>
          </ul>
        </section>

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">
            Earned Security: Can Attachment Styles Change?
          </h2>
          <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Earned security offers a useful alternative to the idea that childhood fixes adult
              relationships permanently. In Adult Attachment Interview research associated with Mary
              Main and later work by Glenn Roisman and colleagues, earned-secure adults can describe
              adverse early experiences while maintaining a relatively coherent, autonomous account
              of their attachment history. This classification concerns the organization of an
              interview narrative; it is not identical to low anxiety and avoidance on a romantic
              attachment questionnaire.
            </p>
            <p>
              More broadly, research synthesized by Mario Mikulincer and Phillip Shaver describes
              how repeated experiences of availability and responsiveness may revise internal
              working models: expectations about whether others can be trusted and whether one's own
              needs are acceptable. Change may be uneven, and a supportive relationship is not a
              substitute for safety or professional care.
            </p>
            <p>
              Practical work begins by recognizing an attachment trigger as it happens: notice
              bodily tension, name the feared outcome and distinguish the present evidence from an
              anticipated rejection. Grounding, paced breathing and emotional labeling may create
              enough room to choose a response. Instead of protest or shutdown, practice a specific
              request for reassurance or a time-limited break with an agreed return. Repair after
              conflict matters more than never becoming activated.
            </p>
            <p>
              Therapy can support this process.{" "}
              <Link
                to="/articles/$slug"
                params={{ slug: "emotionally-focused-therapy-eft" }}
                className="text-primary underline"
              >
                Emotionally Focused Therapy
              </Link>{" "}
              has research support for couple distress and targets interaction cycles and emotional
              accessibility.{" "}
              <Link
                to="/articles/$slug"
                params={{ slug: "internal-family-systems-ifs-therapy" }}
                className="text-primary underline"
              >
                Internal Family Systems
              </Link>{" "}
              offers a different framework for exploring protective responses, but its evidence base
              for changing attachment classifications is more limited.{" "}
              <Link
                to="/articles/$slug"
                params={{ slug: "schema-therapy" }}
                className="text-primary underline"
              >
                Schema Therapy
              </Link>{" "}
              explores enduring emotional needs, relational expectations and protective coping.
              Treatment should be individualized rather than selected solely from an attachment
              label.
            </p>
          </div>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">
            Attachment Style vs. Personality Traits &amp; Clinical Patterns
          </h2>
          <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Attachment style describes expectations about closeness, availability and support,
              especially when a relationship feels threatened. Personality traits describe broader
              tendencies across situations. Big Five neuroticism, for example, may contribute to
              sensitivity to distress, while agreeableness may influence cooperation; neither
              determines attachment style. Two people with similar trait scores may have quite
              different experiences of trust and dependence.
            </p>
            <p>
              The Enneagram offers an interpretive framework centered on proposed motivations, while
              MBTI describes preferences within a typological model. These frameworks have different
              empirical foundations and should not be treated as interchangeable measures of
              attachment. Combining them can prompt reflection, but apparent agreement between
              results is not clinical evidence.
            </p>
            <p>
              Explore the{" "}
              <Link to="/tests" className="text-primary underline">
                assessment library
              </Link>{" "}
              or{" "}
              <Link to="/mbti" className="text-primary underline">
                MBTI guide
              </Link>{" "}
              for these distinctions. Insecure attachment is a normal-range relational adaptation,
              not a diagnosis. Borderline, Avoidant and Dependent Personality Disorders require a
              broader clinical assessment of enduring patterns and impairment; our{" "}
              <Link to="/personality-disorders" className="text-primary underline">
                personality disorders library
              </Link>{" "}
              explains these boundaries. No attachment style implies a personality disorder.
            </p>
          </div>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-5">
            {faq.map(([question, answer = ""], index) => (
              <div key={question}>
                <h3 className="font-display text-lg text-foreground">{question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {index === 3 ? (
                    <>
                      {answer.split("pursuer-distancer cycle")[0]}
                      <Link
                        to="/articles/$slug"
                        params={{ slug: "the-pursuer-distancer-cycle-explained" }}
                        className="text-primary underline"
                      >
                        pursuer-distancer cycle
                      </Link>
                      {answer.split("pursuer-distancer cycle")[1]}
                    </>
                  ) : index === 4 ? (
                    <>
                      {answer.split("Personality disorders")[0]}
                      <Link to="/personality-disorders" className="text-primary underline">
                        Personality disorders
                      </Link>
                      {answer.split("Personality disorders")[1]}
                    </>
                  ) : (
                    answer
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">References &amp; Academic Sources</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">
            {references.map((reference) => {
              const [citation, doi] = reference.split(" https://doi.org/");
              return (
                <li key={reference}>
                  {citation}
                  {doi && (
                    <>
                      {" "}
                      <a
                        href={"https://doi.org/" + doi}
                        className="break-all text-primary underline"
                      >
                        https://doi.org/{doi}
                      </a>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <div className="panel mt-12 p-6 text-center sm:p-8">
          <p className="font-display text-xl text-foreground">Not sure which one describes you?</p>
          <Link
            to="/tests/$slug"
            params={{ slug: "attachment-style" }}
            search={{ r: undefined, person: 1 }}
            className="mt-4 inline-flex text-sm text-primary hover:text-gold"
          >
            Take the free attachment style test
          </Link>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Cosmic Dossier includes a short attachment assessment as part of your full personality
            dossier.
          </p>
          <Link
            to="/input"
            className="mt-5 inline-flex rounded-full px-7 py-3 font-display text-base text-primary-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Start My Report →
          </Link>
        </div>
      </div>
    </main>
  );
}
