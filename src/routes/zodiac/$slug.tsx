import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ZodiacArt } from "@/components/cosmic/ZodiacArt";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { SIGN_GLYPH } from "@/lib/astro";
import {
  ZODIAC_SIGNS,
  signBySlug,
  signsByElement,
  signsByModality,
  type ZodiacSign,
} from "@/lib/zodiac-signs";

const editorial: Record<string, string[]> = {
  aries: [
    "Fire symbolizes initiative and enthusiasm; Aries expresses it through the first move rather than sustained performance.",
    "Cardinal modality emphasizes beginnings, especially the moment a possibility becomes an action.",
    "Mars traditionally represents assertion, effort and conflict; the archetype asks how courage can coexist with restraint.",
    "Directness can make needs easier to discuss, but urgency is not a substitute for mutual consent. A useful reflection is whether disagreement can be heard without immediately trying to resolve it.",
    "Starting a project and maintaining it require different skills. Consider how clear milestones and feedback can support follow-through.",
    "Aries does not imply aggression or fearlessness. Courage can include waiting, asking for help and changing course.",
  ],
  taurus: [
    "Earth symbolizes tangible resources and embodied experience; Taurus emphasizes cultivating what already has value.",
    "Fixed modality represents continuity and consolidation, raising questions about when stability becomes rigidity.",
    "Venus traditionally symbolizes pleasure, affection and value; Taurus emphasizes sensory enjoyment and material care.",
    "Reliable routines can support intimacy, but a relationship also needs room for renegotiation. Consider whether familiar habits still serve both people.",
    "Patient improvement can be valuable in craft or operations, while periodic review helps distinguish durable investments from sunk costs.",
    "Taurus does not establish materialism or stubbornness. Enjoying comfort and being open to change are compatible.",
  ],
  gemini: [
    "Air symbolizes communication and ideas; Gemini emphasizes exchanging information and noticing connections.",
    "Mutable modality represents adaptation, here expressed through changing perspectives and exploring alternatives.",
    "Mercury traditionally symbolizes language, learning and exchange; Gemini emphasizes curiosity and conversation.",
    "Conversation can create closeness, but listening without immediately reframing a feeling can be equally valuable. Consider how curiosity and consistency can coexist.",
    "Exploring several approaches can support creative work. A written priority list can help turn promising ideas into completed projects.",
    "Gemini does not imply dishonesty or two personalities. Changing an opinion in response to evidence can be a strength.",
  ],
  cancer: [
    "Water symbolizes feeling and connection; Cancer emphasizes creating a place of belonging.",
    "Cardinal modality represents initiation, here expressed through establishing emotional or domestic foundations.",
    "The Moon traditionally symbolizes rhythms, memory and nourishment; Cancer emphasizes the symbolism of care.",
    "Care can be offered without anticipating every need. Consider whether direct requests and reciprocal support make closeness easier than guessing.",
    "Building continuity and supportive routines can benefit teams, while clear boundaries prevent care from becoming an unlimited obligation.",
    "Cancer does not establish oversensitivity or parental aptitude. Emotional expression and caregiving skills vary independently of birth dates.",
  ],
  leo: [
    "Fire symbolizes vitality and expression; Leo emphasizes sustained creative warmth.",
    "Fixed modality represents continuity, here expressed through commitment to a creative vision or identity.",
    "The Sun traditionally symbolizes vitality and identity; Leo emphasizes visibility and wholehearted expression.",
    "Recognition can be meaningful without becoming a test of affection. Consider how both partners can feel seen, including when neither is performing.",
    "Creative ownership and public feedback may be useful reflection themes, alongside the ability to share credit and receive criticism.",
    "Leo does not imply narcissism or extroversion. A desire for recognition is not a clinical diagnosis.",
  ],
  virgo: [
    "Earth symbolizes practical experience; Virgo emphasizes refining processes and attending to details.",
    "Mutable modality represents adaptation, here expressed through adjusting methods as new information appears.",
    "Mercury traditionally symbolizes analysis and communication; Virgo emphasizes discrimination and practical application.",
    "Practical help can express affection, but unsolicited correction may feel different to its recipient. Asking what support is wanted can clarify the difference.",
    "Quality standards can improve work when paired with a definition of completion. Consider when another revision adds value and when it merely delays delivery.",
    "Virgo does not imply OCD or perfectionism. Clinical symptoms and actual work habits require independent assessment.",
  ],
  libra: [
    "Air symbolizes ideas and social exchange; Libra emphasizes comparing perspectives and negotiating shared meaning.",
    "Cardinal modality represents initiation, here expressed through establishing agreements and partnerships.",
    "Venus traditionally symbolizes affection, aesthetics and value; Libra emphasizes reciprocity and harmony.",
    "Fairness includes one's own preferences as well as another person's. Consider whether a peaceful agreement reflects genuine consent or an unspoken compromise.",
    "Comparing perspectives can improve decisions, especially when criteria and deadlines prevent endless deliberation.",
    "Libra does not imply indecisiveness or dependence. Diplomacy can coexist with firm boundaries.",
  ],
  scorpio: [
    "Water symbolizes emotional experience; Scorpio emphasizes concentrated attention to what is private or difficult to express.",
    "Fixed modality represents continuity, here expressed through sustained commitment and the tension between holding on and letting go.",
    "Mars traditionally symbolizes assertion and conflict; modern astrology associates Pluto with power and transformation. These are distinct interpretive traditions.",
    "Privacy and honesty need not conflict. Consider whether vulnerability can be negotiated directly rather than using loyalty tests or assuming hidden motives.",
    "Sustained investigation can be useful when evidence guides conclusions. Consider how openness to correction balances the desire to uncover deeper explanations.",
    "Scorpio does not imply manipulation, jealousy or exceptional insight into motives. Trustworthiness and emotional regulation cannot be inferred from a chart.",
  ],
  sagittarius: [
    "Fire symbolizes enthusiasm and initiative; Sagittarius emphasizes exploration and the pursuit of meaning.",
    "Mutable modality represents adaptation, here expressed through expanding horizons and revising beliefs.",
    "Jupiter traditionally symbolizes expansion, learning and opportunity; the archetype explores the balance between possibility and proportion.",
    "Autonomy and commitment can coexist when expectations are explicit. Consider how shared exploration and ordinary routines both contribute to intimacy.",
    "A compelling mission can motivate exploration, while realistic timelines and smaller commitments help translate ideas into results.",
    "Sagittarius does not imply infidelity or constant travel. Curiosity can be expressed locally, quietly and within stable commitments.",
  ],
  capricorn: [
    "Earth symbolizes practical resources; Capricorn emphasizes organizing effort over time.",
    "Cardinal modality represents initiation, here expressed through establishing structures and long-range plans.",
    "Saturn traditionally symbolizes limits, responsibility and time; the archetype explores the balance between discipline and flexibility.",
    "Reliability can express care, but emotional availability deserves attention in its own right. Consider how support can be offered without turning every difficulty into a task.",
    "Long-term goals benefit from sustainable pacing, realistic constraints and shared responsibility. Rest need not be earned through exhaustion.",
    "Capricorn does not imply coldness or guaranteed career success. Achievement and emotional expression are independent of Sun sign.",
  ],
  aquarius: [
    "Air symbolizes ideas and social exchange; Aquarius emphasizes systems, principles and collective possibilities.",
    "Fixed modality represents continuity, here expressed through commitment to ideas and values.",
    "Saturn traditionally symbolizes structure and limits; modern astrology associates Uranus with disruption and innovation. Both inform different readings of the archetype.",
    "Independence need not require emotional distance. Consider how explicit requests for space can coexist with responsiveness and dependable connection.",
    "Questioning assumptions can support innovation when paired with evidence, collaboration and willingness to revise a favored idea.",
    "Aquarius does not imply genius or emotional detachment. Originality and intimacy skills cannot be established from a birth chart.",
  ],
  pisces: [
    "Water symbolizes feeling and connection; Pisces emphasizes imagination and sensitivity to atmosphere.",
    "Mutable modality represents adaptation, here expressed through fluid perspectives and imaginative possibilities.",
    "Jupiter traditionally symbolizes expansion and meaning; modern astrology associates Neptune with imagination and dissolution of boundaries.",
    "Compassion can coexist with clear limits. Consider how checking assumptions and maintaining separate interests can support closeness without self-erasure.",
    "Imaginative work can benefit from concrete milestones and practical support. Structure can protect creative time rather than diminish it.",
    "Pisces does not imply psychic ability or helplessness. Empathy and accurate understanding of others are different things.",
  ],
};

export const Route = createFileRoute("/zodiac/$slug")({
  loader: ({ params }) => {
    const sign = signBySlug(params.slug);
    if (!sign) throw notFound();
    return sign;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Sign not found — Cosmic Dossier" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.name} Sun Sign: Traits & Relationships | Cosmic Dossier`;
    const desc = loaderData.overview.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
    };
  },
  component: SignPage,
});

function SignLinks({ label, signs }: { label: string; signs: ZodiacSign[] }) {
  return (
    <div className="panel p-6">
      <h2 className="font-display text-xl text-gold">{label}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {signs.map((s) => (
          <Link
            key={s.slug}
            to="/zodiac/$slug"
            params={{ slug: s.slug }}
            className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-foreground hover:text-gold"
          >
            {SIGN_GLYPH[s.name]} {s.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

function SignPage() {
  const sign = Route.useLoaderData();
  const extra = editorial[sign.slug] ?? ["", "", "", "", "", ""];
  const index = ZODIAC_SIGNS.findIndex((item) => item.slug === sign.slug);
  const previous = ZODIAC_SIGNS[(index + ZODIAC_SIGNS.length - 1) % ZODIAC_SIGNS.length] ?? sign;
  const next = ZODIAC_SIGNS[(index + 1) % ZODIAC_SIGNS.length] ?? sign;
  const sameEl = signsByElement(sign.element).filter((s) => s.slug !== sign.slug);
  const sameMod = signsByModality(sign.modality).filter((s) => s.slug !== sign.slug);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ZodiacArt slug={sign.slug} />
      <StarField count={40} />
      <div className="relative mx-auto max-w-3xl px-5 py-16">
        <Link to="/zodiac" className="text-xs text-muted-foreground hover:text-primary">
          ← All 12 signs
        </Link>

        <div className="mt-8">
          <p className="text-5xl text-primary">{SIGN_GLYPH[sign.name]}</p>
          <SectionTitle as="h1" kicker="Zodiac archive">
            {sign.name}
          </SectionTitle>
          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Element", sign.element],
              ["Modality", sign.modality],
              ["Rulership", sign.ruler],
              ["Approx. dates", sign.dates],
            ].map(([label, value]) => (
              <div key={label} className="panel p-3">
                <dt className="text-xs uppercase tracking-wide text-gold">{label}</dt>
                <dd className="mt-2 break-words text-sm text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-muted-foreground">Exact Sun sign dates vary by year.</p>
          <p className="mt-4 text-lg italic text-foreground/80">"{sign.tagline}"</p>
        </div>

        <div className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Overview</h2>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-foreground/90">{sign.overview}</p>
          <h2 className="mt-6 font-display text-xl text-gold">Core traits</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {sign.coreTraits.map((t) => (
              <span
                key={t}
                className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="panel border-emerald-500/20 p-6">
            <h2 className="font-display text-xl text-gold">Strengths</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {sign.strengths.map((s) => (
                <li key={s}>✦ {s}</li>
              ))}
            </ul>
          </div>
          <div className="panel border-rose-500/20 p-6">
            <h2 className="font-display text-xl text-gold">Challenges</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {sign.challenges.map((s) => (
                <li key={s}>✦ {s}</li>
              ))}
            </ul>
          </div>
        </div>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            Understanding the {sign.name} archetype
          </h2>
          <div className="mt-4 space-y-4">
            {[
              [sign.element + " · Element", extra[0]],
              [sign.modality + " · Modality", extra[1]],
              [sign.ruler + " · Rulership", extra[2]],
            ].map(([label, description]) => (
              <div key={label} className="border-l border-primary/40 pl-4">
                <h3 className="text-sm font-semibold text-gold">{label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="mt-6 space-y-4">
          <div className="panel p-6">
            <h2 className="font-display text-xl text-gold">In relationships</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {sign.inRelationships}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{extra[3]}</p>
          </div>
          <div className="panel p-6">
            <h2 className="font-display text-xl text-gold">At work</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sign.atWork}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{extra[4]}</p>
          </div>
          <section className="panel p-6">
            <h2 className="font-display text-xl text-gold">Beyond the stereotype</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{extra[5]}</p>
          </section>
          <SignLinks label={`Signs that share ${sign.element}`} signs={sameEl} />
          <SignLinks label={`Signs that share ${sign.modality} modality`} signs={sameMod} />
          <div className="panel p-6">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Astrology is a symbolic language with no accepted scientific mechanism. A Sun sign
              alone is a partial picture — your Moon, Rising and other placements matter just as
              much.
            </p>
          </div>
        </div>

        <section className="panel mt-8 p-6 sm:p-8">
          <p className="text-xs uppercase tracking-widest text-gold">The dossier connection</p>
          <h2 className="mt-3 font-display text-2xl text-gold">You’re more than your Sun sign.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Your Sun sign is only one placement. Explore your full natal chart alongside your
            psychological assessment results, with symbolic and psychological interpretations kept
            distinct.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
            {[
              ["☉", "Sun"],
              ["☽", "Moon"],
              ["ASC", "Rising"],
              ["♄", "Planets"],
              ["⌂", "Houses"],
              ["△", "Aspects"],
            ].map(([glyph, label]) => (
              <div key={label} className="rounded-lg border border-border p-2">
                <span aria-hidden="true" className="block text-xl text-gold">
                  {glyph}
                </span>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <GoldLink to="/input">Start My Report</GoldLink>
            <Link
              to="/systems/$slug"
              params={{ slug: "astrology" }}
              className="text-sm text-primary hover:text-gold"
            >
              Explore astrology →
            </Link>
          </div>
          <a
            href="/guides/astrology-and-synastry"
            className="mt-4 inline-block text-sm text-primary hover:text-gold"
          >
            Read the natal charts and synastry guide →
          </a>
        </section>
        <nav aria-label="Zodiac archive" className="panel mt-6 p-5">
          <h2 className="font-display text-xl text-gold">The zodiac archive</h2>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {ZODIAC_SIGNS.map((item) => (
              <Link
                key={item.slug}
                to="/zodiac/$slug"
                params={{ slug: item.slug }}
                aria-current={item.slug === sign.slug ? "page" : undefined}
                className={`rounded-lg border p-2 text-center hover:text-gold ${item.slug === sign.slug ? "border-primary bg-primary/10 text-gold" : "border-border text-muted-foreground"}`}
              >
                <span aria-hidden="true" className="block text-xl">
                  {SIGN_GLYPH[item.name]}
                </span>
                <span className="text-xs">{item.name}</span>
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap justify-between gap-3 text-xs text-primary">
            <Link to="/zodiac/$slug" params={{ slug: previous.slug }}>
              ← {previous.name}
            </Link>
            <Link to="/zodiac">All 12 signs</Link>
            <Link to="/zodiac/$slug" params={{ slug: next.slug }}>
              {next.name} →
            </Link>
          </div>
        </nav>
      </div>
    </main>
  );
}
