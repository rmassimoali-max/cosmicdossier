import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { MBTI_LIBRARY } from "@/lib/interpret/mbti";

const GROUPS: { label: string; blurb: string; types: string[] }[] = [
  {
    label: "Analysts (NT)",
    blurb: "Intuition paired with thinking — systems, strategy and first principles.",
    types: ["INTJ", "INTP", "ENTJ", "ENTP"],
  },
  {
    label: "Diplomats (NF)",
    blurb: "Intuition paired with feeling — meaning, values and human potential.",
    types: ["INFJ", "INFP", "ENFJ", "ENFP"],
  },
  {
    label: "Sentinels (SJ)",
    blurb: "Sensing paired with judging — continuity, reliability and duty.",
    types: ["ISTJ", "ISFJ", "ESTJ", "ESFJ"],
  },
  {
    label: "Explorers (SP)",
    blurb: "Sensing paired with perceiving — immediacy, craft and live problems.",
    types: ["ISTP", "ISFP", "ESTP", "ESFP"],
  },
];

const STACKS: Record<string, string> = {
  INTJ: "Ni Te Fi Se",
  INTP: "Ti Ne Si Fe",
  ENTJ: "Te Ni Se Fi",
  ENTP: "Ne Ti Fe Si",
  INFJ: "Ni Fe Ti Se",
  INFP: "Fi Ne Si Te",
  ENFJ: "Fe Ni Se Ti",
  ENFP: "Ne Fi Te Si",
  ISTJ: "Si Te Fi Ne",
  ISFJ: "Si Fe Ti Ne",
  ESTJ: "Te Si Ne Fi",
  ESFJ: "Fe Si Ne Ti",
  ISTP: "Ti Se Ni Fe",
  ISFP: "Fi Se Ni Te",
  ESTP: "Se Ti Fe Ni",
  ESFP: "Se Fi Te Ni",
};

const GUIDES: [string, string, string][] = [
  [
    "typology-for-beginners",
    "Typology for beginners",
    "Start with the history and vocabulary of personality types.",
  ],
  [
    "cognitive-functions-explained",
    "The eight cognitive functions",
    "Understand Ni, Ne, Si, Se, Ti, Te, Fi and Fe.",
  ],
  [
    "cognitive-function-stacks",
    "Cognitive function stacks explained",
    "Decode the proposed four-function order for any type.",
  ],
  [
    "is-mbti-scientifically-valid",
    "Is MBTI scientifically valid?",
    "Explore reliability, validity and the evidence.",
  ],
  [
    "can-your-mbti-type-change",
    "Can your MBTI type change?",
    "Distinguish changing results from personality development.",
  ],
  [
    "infj-vs-infp",
    "INFJ vs. INFP",
    "Compare the two idealistic types across functions, decisions and stress.",
  ],
  [
    "common-mbti-typing-mistakes",
    "Common MBTI typing mistakes",
    "Avoid stereotypes and misleading shortcuts.",
  ],
  [
    "why-two-people-with-the-same-mbti-type-can-be-completely-different",
    "Same MBTI type, different personalities",
    "Understand variation within a type.",
  ],
  [
    "mbti-vs-big-five-whats-the-difference",
    "MBTI vs. Big Five",
    "Compare categorical and dimensional approaches.",
  ],
];

const FAQ: [string, string][] = [
  [
    "What are the 16 MBTI personality types?",
    "They are ISTJ, ISFJ, INFJ, INTJ, ISTP, ISFP, INFP, INTP, ESTP, ESFP, ENFP, ENTP, ESTJ, ESFJ, ENFJ and ENTJ. Each combines one preference from four pairs. The labels summarize tendencies rather than defining everything about a person.",
  ],
  [
    "What is the rarest MBTI type?",
    "INFJ is often reported among the least common types in particular samples. Estimates depend on the population, questionnaire and sampling method. Rarity does not establish superiority, intelligence or psychological depth.",
  ],
  [
    "Can your MBTI type change?",
    "Yes, a reported type can change, particularly when preference scores are near a midpoint. Context, self-perception and actual personality development can all influence responses. A changed result does not prove that an underlying cognitive function stack has changed.",
  ],
  [
    "Is MBTI scientifically accurate?",
    "Research supports some overlap between MBTI preference dimensions and established personality traits, but evidence for distinct natural types and fixed function stacks is weaker. Use MBTI for reflection rather than diagnosis, hiring or prediction.",
  ],
  [
    "Can two people with the same type be very different?",
    "Yes. Type labels leave out many individual differences, including emotional stability, attachment patterns, values, culture and life experiences. Even people who share all four letters can have very different strengths, habits and relationships.",
  ],
  [
    "Is the Cosmic Dossier MBTI test free?",
    "Yes. Our independent 36-question MBTI-style assessment estimates four preference pairs and relative type matches. It is not the official MBTI instrument or a clinical assessment, and it does not independently measure cognitive functions.",
  ],
];

export const Route = createFileRoute("/mbti/")({
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: {
              "@type": "Answer",
              text: answer,
            },
          })),
        }).replace(/</g, "\\u003c"),
      },
    ],
    meta: [
      { title: "16 MBTI Personality Types Explained | Cosmic Dossier" },
      {
        name: "description",
        content:
          "Explore all 16 MBTI personality types, four preference pairs, cognitive function stacks, scientific limitations and a free 36-question MBTI-style test.",
      },
      { property: "og:title", content: "16 MBTI Personality Types Explained | Cosmic Dossier" },
      {
        property: "og:description",
        content:
          "Explore all 16 Myers-Briggs types, grouped by temperament, with the same per-type reads used in your Cosmic Dossier.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MbtiLanding,
});

function MbtiLanding() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </Link>

        <div className="mt-10 max-w-3xl">
          <SectionTitle as="h1" kicker="The Dossier Files">
            The 16 MBTI Personality Types Explained
          </SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            The Myers-Briggs Type Indicator sorts cognitive preference into 16 types. It describes
            how you prefer to take in information and reach conclusions — not how capable you are,
            and not something fixed for life.
          </p>
        </div>

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">What is MBTI?</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              The Myers-Briggs Type Indicator (MBTI) is a personality framework that describes
              preferences in how people direct attention, gather information, make decisions and
              approach the outside world. Combining four pairs of preferences produces sixteen
              possible four-letter types. A label such as INFJ or ESTP offers a shorthand for a
              pattern, not a complete psychological portrait.
            </p>
            <p>
              The framework traces back to Carl Jung's 1921 book Psychological Types. Katharine Cook
              Briggs and Isabel Briggs Myers later developed a questionnaire inspired by his ideas.
              Their aim was to make differences in psychological preferences easier to recognize and
              discuss. The resulting framework became widely used in personal development, education
              and workplace conversations.
            </p>
            <p>
              Unlike a clinical assessment, typology does not identify mental disorders. It also
              does not measure intelligence, moral character or emotional maturity. A person may
              prefer quiet reflection and still enjoy public speaking, or prefer logical analysis
              while caring deeply about others. Preferences describe possible defaults, not the
              limits of what someone can do.
            </p>
          </div>
          <Link
            to="/tests/$slug"
            params={{ slug: "mbti" }}
            search={{ r: undefined, person: 1 }}
            className="mt-5 inline-flex rounded-full px-6 py-3 font-display text-primary-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Take the free 36-question MBTI-style test
          </Link>
          <p className="mt-3 text-xs text-muted-foreground">
            Independent educational assessment, not the official MBTI instrument.
          </p>
        </section>

        <div className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">The four dichotomies</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            <li>
              <span className="text-foreground">I / E</span> — where attention naturally goes:
              inward and processed before speaking, or outward and partly thought out loud.
            </li>
            <li>
              <span className="text-foreground">S / N</span> — what you trust: concrete detail and
              direct observation, or pattern, inference and possibility.
            </li>
            <li>
              <span className="text-foreground">T / F</span> — how you weigh a decision: coherence
              and consequence first, or impact on people and values first.
            </li>
            <li>
              <span className="text-foreground">J / P</span> — how you hold structure: decisions
              closed and settled, or options open and emergent.
            </li>
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            MBTI is a useful shared vocabulary rather than a validated clinical instrument. In your
            dossier it's read alongside the more empirically grounded Big Five, never in place of
            it.
          </p>
        </div>

        <section className="mt-10 space-y-4 text-sm leading-relaxed text-muted-foreground">
          <h2 className="font-display text-2xl text-gold">How to read the four letters</h2>
          <p>
            Consider INFP: I represents introversion, N represents intuition, F represents feeling
            and P represents perceiving. The letters describe preferences, not exclusive behaviors.
            Someone close to the midpoint between thinking and feeling might receive different
            letters on different occasions without experiencing a fundamental personality change.
          </p>
          <p>
            The judging and perceiving distinction concerns how a person prefers to engage with the
            external world. It does not mean that judging types are judgmental or that perceiving
            types are unusually perceptive. Similarly, feeling does not mean irrational, and
            thinking does not mean unemotional.
          </p>
          <h2 className="font-display text-2xl text-gold">Explore all 16 MBTI types</h2>
          <p>
            The following four informal groupings organize the profiles by shared letters. They are
            useful navigation categories, not independently validated psychological classes. Select
            any type to explore its proposed strengths, blind spots, relationships and work
            preferences.
          </p>
        </section>

        {GROUPS.map((group) => (
          <section key={group.label} className="mt-12">
            <div className="flex items-center gap-3 text-xs text-primary/80">
              <span className="tracking-cosmic">{group.label.toUpperCase()}</span>
              <span className="h-px flex-1 bg-primary/20" />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{group.blurb}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {group.types.map((code) => {
                const profile = MBTI_LIBRARY[code];
                if (!profile) return null;
                return (
                  <Link
                    key={code}
                    to="/mbti/$type"
                    params={{ type: code.toLowerCase() }}
                    className="panel group p-6 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <p className="tracking-cosmic text-[0.65rem] text-primary/80">{profile.type}</p>
                    <h3 className="mt-1 font-display text-xl text-foreground transition-colors group-hover:text-gold">
                      {profile.nickname}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {profile.core}
                    </p>
                    <span className="mt-4 inline-block text-xs text-primary">Read more →</span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}

        <section className="panel mt-12 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">
            MBTI cognitive function stacks: all 16 types
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Jungian typology also describes eight cognitive functions: introverted and extraverted
              forms of sensing, intuition, thinking and feeling. Later interpretations arrange four
              of these functions into a proposed hierarchy for each type. The dominant function is
              considered the preferred process, the auxiliary provides balance, and the tertiary and
              inferior functions are described as less preferred.
            </p>
            <p>
              For example, the conventional INFJ stack is Ni, Fe, Ti and Se, whereas INFP is
              described as Fi, Ne, Si and Te. Although the types differ by only one letter, the
              theoretical stacks differ substantially. This is one reason function-based
              descriptions can differ from simple four-letter stereotypes.
            </p>
            <p>
              The table uses the conventional alternating-attitude stack associated with Grant-style
              typology. It is a theoretical reference, not a measurement of brain activity or a
              validated hierarchy of mental processes. Read our{" "}
              <Link
                to="/articles/$slug"
                params={{ slug: "cognitive-function-stacks" }}
                className="text-primary underline"
              >
                cognitive function stacks guide
              </Link>{" "}
              for the derivation rules and limitations.
            </p>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <caption className="pb-3 text-left text-muted-foreground">
                Conventional four-function order for each MBTI type
              </caption>
              <thead>
                <tr className="border-b border-primary/20">
                  {["Type", "Dominant", "Auxiliary", "Tertiary", "Inferior"].map((label) => (
                    <th key={label} scope="col" className="px-2 py-2 text-gold">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {GROUPS.flatMap((group) => group.types).map((code) => (
                  <tr key={code} className="border-b border-primary/10">
                    <th scope="row" className="px-2 py-2">
                      <Link
                        to="/mbti/$type"
                        params={{ type: code.toLowerCase() }}
                        className="text-primary underline"
                      >
                        {code}
                      </Link>
                    </th>
                    {(STACKS[code] ?? "")
                      .split(" ")
                      .filter(Boolean)
                      .map((fn) => (
                        <td key={fn} className="px-2 py-2">
                          {fn}
                        </td>
                      ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            N = intuition, S = sensing, T = thinking, F = feeling; i = introverted, e = extraverted.
          </p>
        </section>

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">
            Is MBTI supported by personality science?
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Research has found meaningful overlap between several MBTI preference dimensions and
              the Big Five personality traits. However, the evidence does not establish that people
              naturally fall into sixteen discrete categories. Continuous trait scores can retain
              information that is lost when a score is converted into a letter.
            </p>
            <p>
              For instance, two people with nearly identical extraversion scores may receive
              opposite letters if they fall on different sides of a cutoff. Meanwhile, two people
              assigned the same letter can differ considerably in the strength of that preference.
              This helps explain why a type result may change on retesting and why identical types
              can describe very different individuals.
            </p>
            <p>
              Modern trait psychology also measures characteristics that the four-letter model does
              not directly capture, including neuroticism or emotional stability. Evidence for a
              fixed hierarchy of cognitive functions is substantially weaker than evidence for
              continuous personality traits. MBTI is best treated as a vocabulary for reflection,
              not a diagnostic instrument or a basis for high-stakes decisions.
            </p>
            <p>
              Cosmic Dossier combines multiple perspectives so that a type label is not mistaken for
              a complete identity. Compare your preferences with your Big Five results, attachment
              patterns and lived experience. When frameworks disagree, consider the differences
              rather than forcing them into a single explanation.
            </p>
          </div>
          <h3 className="mt-5 font-display text-lg text-gold">References and further reading</h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
            <li>Jung, C. G. (1921). Psychological Types.</li>
            <li>
              McCrae, R. R., &amp; Costa, P. T., Jr. (1989). Reinterpreting the Myers-Briggs Type
              Indicator from the perspective of the five-factor model of personality. Journal of
              Personality, 57, 17–40.{" "}
              <a
                href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x"
                className="text-primary underline"
              >
                DOI: 10.1111/j.1467-6494.1989.tb00759.x
              </a>
              .
            </li>
            <li>
              Pittenger, D. J. (2005). Cautionary comments regarding the Myers-Briggs Type
              Indicator. Consulting Psychology Journal: Practice and Research, 57, 210–221.{" "}
              <a
                href="https://doi.org/10.1037/1065-9293.57.3.210"
                className="text-primary underline"
              >
                DOI: 10.1037/1065-9293.57.3.210
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl text-gold">MBTI articles and guides</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Explore the theory, research and everyday implications in our related dossier files.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {GUIDES.map(([slug, title, description]) => (
              <Link
                key={slug}
                to="/articles/$slug"
                params={{ slug }}
                className="panel block p-5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <h3 className="font-display text-lg text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="panel mt-12 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">Frequently asked questions about MBTI</h2>
          <div className="mt-5 space-y-6">
            {FAQ.map(([question, answer]) => (
              <div key={question}>
                <h3 className="font-display text-lg text-foreground">{question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="panel mt-12 p-6 text-center sm:p-8">
          <p className="font-display text-xl text-foreground">Not sure which type is yours?</p>
          <Link
            to="/tests/$slug"
            params={{ slug: "mbti" }}
            search={{ r: undefined, person: 1 }}
            className="mt-4 inline-flex text-sm text-primary hover:text-gold"
          >
            Take the free MBTI-style test
          </Link>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Cosmic Dossier includes a short MBTI estimate as part of your full personality dossier —
            read alongside Enneagram, attachment style, Big Five and your natal chart.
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
