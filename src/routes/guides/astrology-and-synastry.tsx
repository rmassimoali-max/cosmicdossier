import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";

const article = {
  slug: "astrology-and-synastry",
  seoTitle: "Natal Charts & Synastry: A Complete Guide to Chart Reading",
  title: "How Natal Charts & Synastry Work: Reading Symbolic Architecture Without Fluff",
  category: "Astrology & Synastry",
  excerpt:
    "Learn how natal charts and synastry work through planetary placements, houses, aspects, and chart rulers to explore personality and relationship dynamics.",
  readTime: "13 min read",
  content: [
    "Knowing someone's Sun sign tells you roughly as much about their astrological architecture as knowing their job title tells you about their personality. It identifies one organizing feature while leaving most of the internal structure unexplored.",
    "A natal chart maps the positions of celestial bodies at the time and location of birth, organizing them into signs, houses, and angular relationships called aspects. Synastry compares two natal charts to examine how their respective configurations interact, highlighting symbolic themes of attraction, compatibility, tension, emotional responsiveness, and relational friction.",
    "Neither method is adequately represented by a compatibility percentage or a list of zodiac signs that supposedly belong together. The architecture is considerably more intricate.",
    "Understanding [astrology as a system](/systems/astrology) requires distinguishing its individual components before attempting to interpret them collectively. Understanding relationships through synastry requires an additional step: recognizing that two internally complex people create a third layer of complexity when they interact.",
    "## Key Takeaways",
    "- **A natal chart is an architecture, not a personality label.** Planets represent functions, signs describe their expression, houses establish context, and aspects describe relationships between functions.\n- **Synastry examines interaction rather than individual identity.** It compares planetary placements and house overlays across two charts to identify potential relational themes.\n- **Friction and compatibility are not opposites.** Challenging aspects can symbolize engagement and attraction, while harmonious aspects may represent ease without necessarily producing intimacy.\n- **Interpretation requires synthesis.** No single placement, aspect, or house overlay adequately explains a person's temperament or the quality of a relationship.",
    "## 1. What Is a Natal Chart?",
    "A natal chart, also called a birth chart, is a circular representation of celestial positions calculated for a specific date, time, and geographic location.",
    "In Western tropical astrology, the zodiac is divided into twelve equal segments of 30 degrees, beginning at the March equinox. Planetary positions are mapped onto this 360-degree framework alongside the Ascendant, Midheaven, and other calculated points.",
    "The resulting chart contains four primary interpretive layers:",
    "- **Planets:** What psychological or symbolic function is being represented?\n- **Signs:** How is that function expressed?\n- **Houses:** In which area of experience is that function emphasized?\n- **Aspects:** How does that function interact with other parts of the chart?",
    "Consider Mercury in Scorpio in the third house. Mercury represents communication and information processing. Scorpio introduces themes of depth, privacy, and investigation, while the third house concerns communication, learning, and immediate surroundings.",
    "The combined interpretation emphasizes investigative communication rather than simply describing someone as a Scorpio.",
    "Add a square between Mercury and Mars, and another dimension appears: the relationship between thought, expression, assertion, and conflict.",
    "The placement has not changed. Its context has.",
    "### Why Birth Time and Location Matter",
    "Birth time determines the orientation of the chart relative to the local horizon and meridian. Geographic location is necessary to calculate that orientation accurately.",
    "The Ascendant moves through the zodiac over approximately 24 hours, although individual signs rise at different rates depending on latitude and other astronomical factors.",
    "An inaccurate birth time can alter the Ascendant, house cusps, planetary house placements, and aspects involving chart angles. The Moon also moves quickly enough that its degree, and occasionally its sign, may differ substantially across a single day.",
    "When birth time is unknown, planetary sign placements and many interplanetary aspects remain usable, but house-based interpretations and angular contacts should be treated as uncertain.",
    "## 2. Planets: The Functional Architecture",
    "Astrological planets represent distinct categories of experience. The term includes the Sun and Moon, traditionally called the luminaries, even though neither is astronomically classified as a planet.",
    "### The Luminaries: Identity and Emotional Regulation",
    "The Sun and Moon occupy central positions in natal interpretation.",
    "The Sun represents conscious identity, vitality, self-expression, and the organization of personal direction. The Moon represents emotional needs, habitual responses, familiarity, and subjective security.",
    "These functions do not necessarily operate in agreement.",
    "A Capricorn Sun paired with an Aries Moon, for example, introduces a symbolic contrast between controlled ambition and immediate emotional responsiveness. One function favors planning and restraint; the other favors direct engagement.",
    "The interesting question is not which placement represents the person's real identity. It is how the two functions coexist.",
    "### Personal, Social, and Outer Planets",
    "The remaining planets expand the chart's functional vocabulary.",
    "| Planet | Primary symbolic function | Interpretive emphasis |\n|---|---|---|\n| Sun | Identity and vitality | Self-expression, direction, recognition |\n| Moon | Emotional security | Needs, habits, instinctive responses |\n| Mercury | Cognition and communication | Language, interpretation, learning |\n| Venus | Affection and valuation | Attraction, preferences, reciprocity |\n| Mars | Assertion and desire | Initiative, anger, boundaries |\n| Jupiter | Expansion and meaning | Beliefs, opportunity, exploration |\n| Saturn | Structure and limitation | Responsibility, inhibition, endurance |\n| Uranus | Disruption and independence | Autonomy, experimentation, change |\n| Neptune | Imagination and permeability | Idealization, ambiguity, sensitivity |\n| Pluto | Power and transformation | Control, intensity, vulnerability |",
    "Mercury, Venus, and Mars are commonly grouped with the luminaries as personal planets. Jupiter and Saturn are often described as social planets, while Uranus, Neptune, and Pluto form the modern outer-planet grouping.",
    "Outer planets move slowly enough that their sign placements are shared across substantial portions of a generation. Their individual interpretive significance is often emphasized through house placement, close aspects to personal planets, and contacts with chart angles.",
    "A Pluto sign alone provides limited individual differentiation. A close Venus–Pluto conjunction introduces a more specific symbolic relationship between affection, vulnerability, and power.",
    "## 3. Zodiac Signs: Twelve Modes of Expression",
    "Signs describe how planetary functions are expressed within the zodiac's symbolic vocabulary. They are organized through two intersecting classifications: elements and modalities.",
    "### The Four Elements",
    "Elements describe broad orientations toward experience.",
    "| Element | Zodiac signs | Symbolic orientation |\n|---|---|---|\n| Fire | [Aries](/zodiac/aries), [Leo](/zodiac/leo), [Sagittarius](/zodiac/sagittarius) | Initiative, expression, possibility |\n| Earth | [Taurus](/zodiac/taurus), [Virgo](/zodiac/virgo), [Capricorn](/zodiac/capricorn) | Stability, practicality, implementation |\n| Air | [Gemini](/zodiac/gemini), [Libra](/zodiac/libra), [Aquarius](/zodiac/aquarius) | Ideas, communication, abstraction |\n| Water | [Cancer](/zodiac/cancer), [Scorpio](/zodiac/scorpio), [Pisces](/zodiac/pisces) | Emotional significance, sensitivity, receptivity |",
    "Elemental emphasis is not equivalent to a measured personality trait. A chart dominated by water placements, for instance, does not establish that someone possesses high empathy or emotional intelligence.",
    "It establishes a recurring interpretive theme within the chart.",
    "### The Three Modalities",
    "Modalities describe how expression is initiated, maintained, or adapted.",
    "- **Cardinal:** Aries, Cancer, Libra, and Capricorn emphasize initiation and direction.\n- **Fixed:** Taurus, Leo, Scorpio, and Aquarius emphasize continuity, concentration, and resistance to disruption.\n- **Mutable:** Gemini, Virgo, Sagittarius, and Pisces emphasize adjustment, flexibility, and transition.",
    "Combining element and modality produces each sign's distinctive symbolic structure.",
    "Aries is cardinal fire: initiating action. Taurus is fixed earth: maintaining material stability. Virgo is mutable earth: adjusting practical systems through refinement.",
    "Each configuration carries potential strengths and corresponding costs. Persistence can become rigidity; adaptability can become inconsistency; initiative can outrun the details.",
    "Explore the complete [zodiac sign directory](/zodiac) for individual expressions of this framework.",
    "## 4. The Ascendant, Chart Ruler, and Angular Houses",
    "The Ascendant, commonly called the rising sign, is the zodiacal degree intersecting the eastern horizon at the moment of birth.",
    "It establishes the first-house reference point and is associated with embodiment, immediate engagement with the environment, and the manner in which experience is approached.",
    "Unlike the Sun, which emphasizes identity and direction, the Ascendant concerns orientation.",
    "### The Chart Ruler",
    "The planetary ruler of the Ascendant is commonly called the chart ruler.",
    "Someone with Cancer rising has the Moon as their chart ruler. Its sign, house, and aspects become particularly relevant when examining the chart's organizing themes.",
    "Traditional and modern astrology differ in their rulership assignments for Scorpio, Aquarius, and Pisces. Traditional systems assign Mars, Saturn, and Jupiter respectively, while modern approaches frequently incorporate Pluto, Uranus, and Neptune.",
    "The interpretive method should remain consistent rather than switching rulership systems whenever a more appealing interpretation becomes available.",
    "For a deeper examination of these relationships, see [how the Sun, Moon, rising sign, and chart ruler shape natal architecture](/articles/sun-moon-rising-chart-rulers).",
    "### The Twelve Houses",
    "Houses establish the experiential context of planetary placements.",
    "| House | Primary area of experience |\n|---|---|\n| First | Identity, embodiment, immediate orientation |\n| Second | Resources, possessions, personal values |\n| Third | Communication, learning, immediate environment |\n| Fourth | Home, origins, private foundations |\n| Fifth | Creativity, pleasure, romance |\n| Sixth | Work routines, maintenance, service |\n| Seventh | Partnerships, agreements, interpersonal encounters |\n| Eighth | Shared resources, dependency, vulnerability |\n| Ninth | Beliefs, higher learning, exploration |\n| Tenth | Public direction, vocation, reputation |\n| Eleventh | Groups, networks, collective aspirations |\n| Twelfth | Seclusion, hidden processes, withdrawal |",
    "The first, fourth, seventh, and tenth houses are called angular houses. They are traditionally associated with prominence and activity.",
    "House systems such as Whole Sign, Placidus, and Equal House divide the chart differently. Consequently, the same planet can occupy different houses depending on the calculation method.",
    "House interpretation requires knowing which system produced the chart.",
    "## 5. Aspects: The Geometry of Internal Relationships",
    "Aspects describe angular relationships between planets or calculated chart points.",
    "Their interpretive purpose is to examine how separate symbolic functions reinforce, complicate, or modify one another.",
    "### The Five Major Aspects",
    "| Aspect | Exact angle | Traditional interpretive emphasis |\n|---|---:|---|\n| Conjunction | 0° | Concentration, fusion, mutual emphasis |\n| Sextile | 60° | Cooperation, opportunity, accessible interaction |\n| Square | 90° | Friction, competing demands, activation |\n| Trine | 120° | Fluency, reinforcement, relative ease |\n| Opposition | 180° | Polarity, negotiation, competing perspectives |",
    "A square between the Moon and Saturn, for example, connects emotional security with structure, limitation, and responsibility.",
    "A trine between the same planets retains those functions but changes their geometric relationship. Its interpretation may emphasize emotional containment or stability rather than conflict between emotional needs and restraint.",
    "Neither aspect establishes a particular childhood history or psychological condition.",
    "### What Is an Aspect Orb?",
    "An orb is the permitted deviation from an aspect's exact angle.",
    "If Venus and Mars are separated by 93 degrees, their relationship is three degrees from an exact square.",
    "Astrological traditions and practitioners use different orb allowances. An illustrative modern approach might permit wider orbs for conjunctions and oppositions involving luminaries, narrower allowances for sextiles, and particularly tight orbs for contacts involving calculated points.",
    "Closer aspects are generally given greater interpretive emphasis, although no universal orb standard exists.",
    "The difference matters because overly generous orbs can populate a chart with so many apparent connections that meaningful prioritization becomes difficult.",
    "## 6. What Is Synastry?",
    "[Synastry](/systems/synastry) applies the same planetary vocabulary to the interaction between two natal charts.",
    "Rather than examining relationships between functions within one chart, synastry examines relationships between functions belonging to different people.",
    "If Person A's Moon forms a square to Person B's Mercury, the symbolic emphasis concerns the interaction between A's emotional responses and B's communication patterns.",
    "This is fundamentally different from comparing two Sun signs.",
    "A comprehensive synastry interpretation examines:",
    "- **Interchart aspects:** Angular relationships between placements belonging to different people.\n- **House overlays:** Where one person's planets fall within the other person's houses.\n- **Angular contacts:** Connections involving the Ascendant, Descendant, Midheaven, or IC.\n- **Natal context:** How each person's existing chart configuration informs the interaction.",
    "A synastry contact should never be interpreted in complete isolation from the two charts producing it.",
    "For the complete comparison process, read [Synastry Charts Explained](/articles/synastry-chart-explained).",
    "### Synastry vs. Composite Charts",
    "Synastry and composite charts are related but distinct techniques.",
    "| Method | Calculation | Primary focus |\n|---|---|---|\n| Natal chart | Celestial positions at one person's birth | Individual symbolic architecture |\n| Synastry | Comparison of two natal charts | Interaction between individuals |\n| Composite chart | Midpoints between corresponding natal placements | Symbolic identity of the relationship |\n| Davison relationship chart | Midpoint in birth time and geographic location | Relationship chart calculated for a midpoint moment |",
    "Synastry preserves the distinction between the two individuals. A composite chart constructs a separate symbolic representation of their relationship.",
    "The methods address different interpretive questions and should not be treated as interchangeable.",
    "## 7. House Overlays: Where Another Person Enters the Architecture",
    "House overlays occur when one person's planetary positions are mapped onto another person's natal houses.",
    "A Venus placement falling in someone's fifth house introduces themes of affection and attraction within the context of pleasure, romance, and creative expression.",
    "The same Venus placement falling in another person's sixth house shifts the emphasis toward routines, practical assistance, and everyday cooperation.",
    "Frequently discussed relationship overlays include:",
    "- **Fourth house:** Familiarity, privacy, domestic experience, and emotional foundations.\n- **Fifth house:** Romance, enjoyment, playfulness, and creative engagement.\n- **Seventh house:** Partnership expectations, reciprocity, and interpersonal recognition.\n- **Eighth house:** Vulnerability, intimacy, dependency, and shared resources.\n- **Twelfth house:** Ambiguity, privacy, projection, and less readily articulated experiences.",
    "Overlays are directional. Person A's Venus may fall in Person B's eighth house while Person B's Venus falls in Person A's eleventh.",
    "The symbolic emphasis is not necessarily symmetrical.",
    "This distinction is explored further in [Synastry House Overlays](/articles/synastry-house-overlays).",
    "## 8. Why Challenging Aspects Can Feel Compelling",
    "Popular compatibility interpretations often divide aspects into good and bad categories. This approach overlooks the difference between ease, engagement, and relational health.",
    "A square can symbolize a recurring point of activation. An opposition can emphasize complementary but competing orientations. A conjunction can intensify both the appealing and difficult qualities of the planets involved.",
    "Consider a Venus–Mars square. The symbolic relationship connects affection and attraction with assertion and desire, potentially emphasizing differences in romantic pacing, pursuit, or expressions of interest.",
    "That tension can be experienced as engaging. It can also become exhausting.",
    "Similarly, harmonious aspects may represent familiarity and ease without establishing whether either person is emotionally available.",
    "The distinction is particularly relevant when examining [why anxious and avoidant people can become addicted to each other](/articles/why-anxious-and-avoidant-people-become-addicted-to-each-other). Psychological processes such as intermittent reinforcement and attachment activation can make relational uncertainty feel unusually compelling.",
    "Intensity is not evidence of compatibility.",
    "Read [Squares, Oppositions & Conjunctions in Synastry](/articles/hard-aspects-in-synastry) for a closer examination of these geometric relationships.",
    "### Saturn, Chiron, and the Lunar Nodes",
    "Certain placements receive disproportionate attention in relationship astrology.",
    "Saturn is associated with responsibility, boundaries, inhibition, and continuity. Chiron, a minor celestial body classified as a centaur, is commonly interpreted in modern astrology through themes of sensitivity and vulnerability.",
    "The lunar nodes are calculated points where the Moon's orbital path intersects the ecliptic. Their interpretations vary considerably across astrological traditions.",
    "In contemporary psychological astrology, these contacts frequently introduce themes of familiarity, discomfort, obligation, and developmental tension.",
    "They do not establish that a relationship is permanent, necessary, or destined to occur.",
    "Explore [Saturn, Chiron & the Lunar Nodes in Synastry](/articles/saturn-chiron-nodes-synastry) for the distinctions between these placements.",
    "## 9. Illustrative Example: Reading Two Charts Together",
    "Consider two hypothetical individuals with the following selected placements:",
    "| Placement | Person A | Person B |\n|---|---|---|\n| Sun | Scorpio 20° | Taurus 20° |\n| Moon | Aries 12° | Cancer 12° |\n| Mercury | Scorpio 18° | Taurus 19° |\n| Venus | Scorpio 10° | Capricorn 10° |\n| Mars | Aquarius 10° | Leo 10° |",
    "Several interchart aspects immediately emerge.",
    "Their Suns form an exact opposition, introducing a polarity between two fixed signs. Their Mercury placements form an opposition with a one-degree orb, extending that contrast into communication and interpretation.",
    "Their Moons form an exact square, connecting emotional functions expressed through different elements. Their Venus placements form an exact sextile, introducing a contrasting theme of cooperation around affection and valuation.",
    "Their Mars placements form an exact opposition, while Person A's Venus squares Person B's Mars.",
    "A superficial interpretation might classify the relationship as intensely attractive but incompatible. A more useful reading separates its components.",
    "- **Identity:** Where do the individuals share persistence but differ in direction?\n- **Communication:** Do disagreements become entrenched because neither person readily revises their position?\n- **Emotional responsiveness:** Does one person's directness conflict with the other's need for reassurance?\n- **Affection:** Are there recognizable areas of cooperation despite disagreement?\n- **Assertion:** How do both individuals negotiate initiative, autonomy, and conflict?",
    "Suppose Person A responds to uncertainty by demanding immediate clarification, while Person B withdraws until emotional pressure decreases.",
    "That observable pattern resembles the [pursuer–distancer cycle](/articles/the-pursuer-distancer-cycle-explained). The chart provides a vocabulary for discussing the contrast; their actual behavior establishes whether the pattern exists.",
    "The interpretation becomes more useful when it generates questions rather than verdicts.",
    "## 10. How Astrology Connects to Psychological Self-Reflection",
    "Psychological assessment and astrological interpretation operate through different methods.",
    "Personality measures such as the Big Five use responses to structured items to estimate trait dimensions. Attachment frameworks examine patterns of relational security, anxiety, and avoidance. Astrology organizes experience through celestial positions and inherited symbolic associations.",
    "These frameworks can be explored alongside one another without treating their findings as equivalent.",
    "A person examining Saturn-related themes of inhibition might also consider whether they struggle with perfectionism, fear of criticism, or excessive responsibility. Those psychological patterns require independent examination rather than being inferred from Saturn's placement.",
    "Likewise, a Venus–Pluto interpretation might prompt reflection on intimacy, control, or fear of loss without establishing an attachment classification.",
    "Useful companion resources include:",
    "- [Adult Attachment Style Assessment](/tests/attachment-style) for examining relational anxiety and avoidance.\n- [Big Five Personality Assessment](/tests/big-five) for exploring broad personality trait dimensions.\n- [MBTI Personality Assessment](/tests/mbti) for examining preferences within a typological framework.\n- [The Complete Guide to Personality Development](/guides/personality-development) for understanding developmental and structural perspectives on personality.",
    "The value of integrating frameworks lies partly in their differences. When interpretations diverge, the discrepancy deserves examination rather than an explanation designed to force agreement.",
    "## 11. How to Read a Natal or Synastry Chart Without Overinterpreting It",
    "The most useful reading begins with prioritization.",
    "Start with the luminaries, Ascendant, and chart ruler. Examine personal planets, angular placements, and close major aspects before incorporating slower planets, minor aspects, or additional calculated points.",
    "For synastry, understand each natal chart independently before comparing them. Examine recurring interchart themes rather than allowing one dramatic contact to dominate the interpretation.",
    "Finally, compare the interpretation with observable experience.",
    "Does the proposed communication pattern actually occur? Are boundaries respected? Can disagreements be repaired? Is affection reciprocal? Does the relationship provide sufficient emotional safety?",
    "A chart can contain numerous harmonious aspects while the people involved remain unable to communicate constructively. It can also contain challenging aspects within a stable, respectful partnership.",
    "The geometry is not the relationship. The relationship is what two people repeatedly do.",
    "## Frequently Asked Questions",
    "### What is the difference between a natal chart and a synastry chart?",
    "A natal chart maps celestial positions at one person's birth and provides an individual symbolic framework. A synastry chart compares two natal charts to examine interplanetary aspects, house overlays, and other relational contacts.",
    "### Can synastry determine whether two people are compatible?",
    "Synastry identifies symbolic themes of attraction, cooperation, tension, and relational interaction. It cannot reliably determine relationship success, emotional availability, or long-term compatibility.",
    "### Do you need an exact birth time for synastry?",
    "An accurate birth time is necessary for reliable Ascendant calculations, house placements, and house overlays. Synastry can still examine many interplanetary aspects without birth times, although Moon positions and other time-sensitive placements may be uncertain.",
    "### What are the most important aspects in synastry?",
    "Conjunctions, oppositions, squares, trines, and sextiles involving personal planets and the luminaries are commonly prioritized. Their significance depends on orb tightness, planetary functions, natal context, and the broader configuration of both charts.",
    "### Are squares and oppositions bad for relationships?",
    "Squares and oppositions traditionally symbolize tension, activation, and polarity rather than inherently negative outcomes. They can provide a framework for examining differences, but relationship quality depends on behavior, communication, boundaries, and mutual responsiveness.",
    "## The Dossier Connection",
    "A Sun sign is an entry point. A complete natal chart introduces the architecture behind it, while synastry examines what happens when two architectures intersect.",
    "Cosmic Dossier brings these symbolic frameworks together with personality assessments and attachment insights, allowing you to examine recurring themes, complementary findings, and unresolved differences without reducing yourself or another person to a single classification.",
    "[Start My Report](/input) to calculate your natal chart or compare two charts using the synastry calculator. You can also explore the [complete assessment library](/tests) to add independent personality and relationship frameworks to your dossier.",
    "### Related Dossiers",
    "- [Synastry Charts Explained: How Two Birth Charts Interact in Relationships](/articles/synastry-chart-explained)\n- [Synastry House Overlays: What It Means When Someone's Planets Land in Your Houses](/articles/synastry-house-overlays)\n- [Beyond Your Sun Sign: How Moon, Rising & Chart Rulers Shape Your Natal Architecture](/articles/sun-moon-rising-chart-rulers)",
    "## References & Further Reading",
    "### Historical and Modern Astrological Frameworks",
    "- Brennan, C. (2017). *Hellenistic Astrology: The Study of Fate and Fortune*. Amor Fati Publications.\n- Greene, L. (1976). *Saturn: A New Look at an Old Devil*. Samuel Weiser.\n- Greene, L. (1977). *Relating: An Astrological Guide to Living with Others on a Small Planet*. Coventure.\n- Ptolemy, C. (1940). *Tetrabiblos* (F. E. Robbins, Trans.). Harvard University Press. Original work composed in the second century CE.\n- Tarnas, R. (2006). *Cosmos and Psyche: Intimations of a New World View*. Viking.",
    "### Symbolic Psychology and Personality Research",
    "- Jung, C. G. (1960). *Synchronicity: An Acausal Connecting Principle*. In *The Structure and Dynamics of the Psyche*, Collected Works, Vol. 8. Princeton University Press. Original work published in 1952.\n- John, O. P., Naumann, L. P., & Soto, C. J. (2008). Paradigm shift to the integrative Big Five trait taxonomy: History, measurement, and conceptual issues. In *Handbook of Personality: Theory and Research* (3rd ed., pp. 114–158). Guilford Press.\n- Mikulincer, M., & Shaver, P. R. (2016). *Attachment in Adulthood: Structure, Dynamics, and Change* (2nd ed.). Guilford Press.",
    "## Educational Disclaimer",
    "This article is for educational and self-reflection purposes only. Astrology is a symbolic, interpretive tradition with no accepted scientific mechanism, and natal or synastry charts are not predictive tools or substitutes for psychological or relationship counseling.",
  ],
};

const canonical = "https://www.cosmicdossier.com/guides/astrology-and-synastry";
const faq = [
  {
    "@type": "Question",
    name: "What is the difference between a natal chart and a synastry chart?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "A natal chart maps celestial positions at one person's birth and provides an individual symbolic framework. A synastry chart compares two natal charts to examine interplanetary aspects, house overlays, and other relational contacts.",
    },
  },
  {
    "@type": "Question",
    name: "Can synastry determine whether two people are compatible?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Synastry identifies symbolic themes of attraction, cooperation, tension, and relational interaction. It cannot reliably determine relationship success, emotional availability, or long-term compatibility.",
    },
  },
  {
    "@type": "Question",
    name: "Do you need an exact birth time for synastry?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "An accurate birth time is necessary for reliable Ascendant calculations, house placements, and house overlays. Synastry can still examine many interplanetary aspects without birth times, although Moon positions and other time-sensitive placements may be uncertain.",
    },
  },
  {
    "@type": "Question",
    name: "What are the most important aspects in synastry?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Conjunctions, oppositions, squares, trines, and sextiles involving personal planets and the luminaries are commonly prioritized. Their significance depends on orb tightness, planetary functions, natal context, and the broader configuration of both charts.",
    },
  },
  {
    "@type": "Question",
    name: "Are squares and oppositions bad for relationships?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Squares and oppositions traditionally symbolize tension, activation, and polarity rather than inherently negative outcomes. They can provide a framework for examining differences, but relationship quality depends on behavior, communication, boundaries, and mutual responsiveness.",
    },
  },
];

export const Route = createFileRoute("/guides/astrology-and-synastry")({
  head: () => ({
    links: [{ rel: "canonical", href: canonical }],
    meta: [
      { title: article.seoTitle + " | Cosmic Dossier" },
      { name: "description", content: article.excerpt },
      { property: "og:title", content: article.title },
      { property: "og:description", content: article.excerpt },
      { property: "og:type", content: "article" },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          mainEntityOfPage: canonical,
          author: { "@type": "Organization", name: "Cosmic Dossier" },
          publisher: { "@type": "Organization", name: "Cosmic Dossier" },
        }).replace(/</g, "\\u003c"),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq,
        }).replace(/</g, "\\u003c"),
      },
    ],
  }),
  component: GuidePage,
});

function renderInline(value: string) {
  return value.split(/(\[[^\]]+\]\(\/[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
    if (match)
      return (
        <a key={i} href={match[2]} className="text-primary underline">
          {match[1]}
        </a>
      );
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function GuidePage() {
  return (
    <main className="relative min-h-screen">
      <StarField count={35} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <Link to="/articles" className="text-xs text-muted-foreground hover:text-primary">
          ← All Dossier Files
        </Link>
        <header className="mt-10">
          <p className="tracking-cosmic text-xs text-primary/80">
            CORNERSTONE GUIDE · {article.category}
          </p>
          <SectionTitle>{article.title}</SectionTitle>
          <p className="mt-5 text-lg leading-relaxed text-foreground/75">{article.excerpt}</p>
          <p className="mt-4 text-xs text-muted-foreground">
            {article.readTime} · Cosmic Dossier Editorial
          </p>
        </header>
        <div className="mt-10 space-y-5 leading-relaxed text-foreground/80">
          {article.content.map((paragraph, index) => {
            if (paragraph.startsWith("## "))
              return (
                <h2 key={index} className="mt-10 text-xl font-semibold text-gold">
                  {paragraph.slice(3)}
                </h2>
              );
            if (paragraph.startsWith("### "))
              return (
                <h3 key={index} className="mt-6 text-lg font-medium text-gold">
                  {paragraph.slice(4)}
                </h3>
              );
            if (paragraph.startsWith("|")) {
              const [headers, ...rows] = paragraph
                .split("\n")
                .map((line) =>
                  line
                    .split("|")
                    .slice(1, -1)
                    .map((cell) => cell.trim()),
                )
                .filter((row) => !row.every((cell) => /^[-:]+$/.test(cell)));
              return (
                <div key={index} className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-primary/20">
                        {headers?.map((cell) => (
                          <th key={cell} scope="col" className="px-2 py-2 text-gold">
                            {renderInline(cell)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map(([first, ...cells]) => (
                        <tr key={first} className="border-b border-primary/10">
                          <th scope="row" className="px-2 py-2 font-medium">
                            {renderInline(first ?? "")}
                          </th>
                          {cells.map((cell, i) => (
                            <td key={i} className="px-2 py-2">
                              {renderInline(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            if (paragraph.startsWith("- "))
              return (
                <ul key={index} className="list-disc space-y-2 pl-6">
                  {paragraph.split("\n").map((item, i) => (
                    <li key={i}>{renderInline(item.slice(2))}</li>
                  ))}
                </ul>
              );
            if (
              paragraph.startsWith(
                "This article is for educational and self-reflection purposes only.",
              )
            )
              return (
                <aside key={index} className="rounded-lg border border-primary/30 p-5">
                  {paragraph}
                </aside>
              );
            return <p key={index}>{renderInline(paragraph)}</p>;
          })}
        </div>
        <div className="panel mt-10 p-5">
          <Link to="/tests" className="text-primary underline">
            Explore the free personality assessment library
          </Link>
        </div>
      </article>
    </main>
  );
}
