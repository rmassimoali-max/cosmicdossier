import { createFileRoute, Link } from "@tanstack/react-router";
import { FrameworkFinderWidget } from "@/components/cosmic/FrameworkFinderWidget";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import type { Article } from "@/lib/articles";

const article: Article = {
  slug: "personality-development",
  seoTitle: "Personality Development: Stages, Structures & Adaptations",
  title: "The Complete Guide to Personality Development: Stages, Structures & Adaptations",
  category: "Personality Development & Psychodynamic Theory",
  excerpt:
    "How does personality develop? Explore Erikson, Mahler, Kernberg, Greenberg, and Loevinger, and how each theory explains stages, structure, and change.",
  readTime: "13 min read",
  content: [
    "Personality development is the long process by which temperament, relationships, culture, and lived experience settle into a recognizable way of thinking, feeling, and relating to other people. No single theory explains all of it, because the major frameworks ask different questions: what tasks do we face at each life stage, how is a personality organized, how do people adapt to early difficulty, and which traits stay stable?",
    "This guide maps those questions so you can see where each theory fits. Each framework gets an introduction here and a full treatment in its own article.",
    "## Key takeaways",
    "- Different theories answer different questions. Stage models describe change over time, structural models describe how a personality is organized, adaptation models describe protective patterns, and trait models measure stable differences.",
    "- Development is not destiny. Temperament, genetics, culture, and later relationships all shape outcomes, so no childhood experience maps neatly onto an adult pattern.\n- Many classic theories are historical. Several have influenced clinical practice far more than they have been tested in research.\n- Personality keeps changing. Change is gradual and usually modest, but it continues into adulthood.",
    "## What personality development actually means",
    "Personality is the relatively consistent pattern of how a person thinks, feels, behaves, and relates across situations. Development is the story of how that pattern forms and shifts. Researchers often describe three layers that interact over time:",
    "- Dispositional traits are broad tendencies such as sociability, emotional reactivity, and conscientiousness.\n- Characteristic adaptations are the habits, goals, defenses, and relationship strategies built on top of those tendencies.\n- Narrative identity is the story a person tells about who they are and how they became that way.",
    "Most of the theories below focus on one layer. That is why they can look contradictory when they are really describing different parts of the same process.",
    "Personality formation is also never a one-way street. A sensitive infant evokes different responses from caregivers than an easygoing one, and those responses shape the child's expectations in turn. Genes, temperament, family, culture, schools, peers, and chance events all feed the process, which is why the frameworks below are best read as lenses rather than blueprints.",
    "## Four questions, four kinds of frameworks",
    "Most confusion about personality theories comes from treating them as competitors. They are better understood as tools built for different jobs.",
    "| Framework | Type | Core question | Primary focus |\n| --- | --- | --- | --- |\n| Erikson | Stage model | What tensions do people face across the lifespan? | Psychosocial development and identity |\n| Mahler | Stage model | How does a child become psychologically separate from a caregiver? | Early differentiation and individuation |\n| Loevinger | Stage model | How does a person's way of making meaning mature? | Ego functioning and self-awareness |\n| Kernberg | Structural model | How integrated is identity, and how does a person defend and test reality? | Structural organization of personality |\n| Greenberg | Adaptation model | What survival patterns do people build around closeness, admiration, and safety? | Clinical adaptations and interpersonal patterns |\n| Bowlby | Attachment theory | How do early bonds shape relational expectations? | Security and attachment bonds |\n| Big Five / MBTI | Trait / type models | How do people differ in stable preferences and tendencies? | Measurement of traits or preferences |\n| DSM-5-TR | Diagnostic system | When does a pattern meet criteria for a disorder? | Clinical classification |",
    "These frameworks work at different explanatory levels, so you cannot convert one into another. A person's Big Five profile does not tell you their personality organization, and an attachment style is not a developmental stage.",
    "## The foundations: temperament and attachment",
    "Before any stage theory applies, a baby arrives with a temperament: an inborn style of reactivity, activity, and emotional intensity. Temperament is not the whole story, but it sets the starting conditions. Some children seem especially responsive to their surroundings for better and for worse, an idea explored in [the orchid hypothesis and temperament](/articles/the-orchid-hypothesis-sensitivity-as-temperament).",
    "John Bowlby's work added the relational layer. He proposed that infants form bonds with caregivers as a survival system, and that repeated experiences with those caregivers build internal expectations about whether others are reliable and whether the self is worthy of care (Bowlby, 1969). Later research turned this into [the familiar attachment styles](/attachment), which describe patterns in how people seek and tolerate closeness.",
    "Attachment is a theory about bonds, not a complete theory of personality. Research suggests that attachment patterns show moderate continuity from childhood to adulthood, and that later relationships can shift them (Fraley & Roisman, 2019). Attachment security also does not equal healthy personality in general: [the two dimensions of attachment](/articles/the-two-dimensions-of-attachment) describe relational anxiety and avoidance, not overall maturity or character.",
    "## Developmental stage theories: change over time",
    "Stage theories share a simple premise: people face recurring developmental tasks, and how those tasks are handled shapes later functioning. They differ in what they track and when. Treat the ages and sequences as useful maps, not deadlines.",
    "### Erikson: the lifespan view",
    "Erik Erikson proposed eight psychosocial stages, each organized around a central tension, from trust versus mistrust in infancy to integrity versus despair in late life (Erikson, 1950). Adolescence brings the famous crisis of identity versus role confusion. His distinctive contribution was extending development across the whole lifespan rather than ending it in childhood.",
    "Erikson also made clear that these tensions are not resolved once and for all. A person can revisit questions of trust, autonomy, or purpose in midlife or after a major loss. The full model, including its virtues and cultural limits, is covered in [Erikson's eight stages of psychosocial development](/articles/erikson-stages-of-psychosocial-development).",
    "### Mahler: early separation and individuation",
    "Margaret Mahler and colleagues proposed that infants gradually develop a sense of being a separate person while staying emotionally connected to a caregiver. Her subphases are differentiation, practicing, rapprochement, and consolidation, the last tied to what she called emotional object constancy: the capacity to hold a stable internal sense of someone even when they are absent (Mahler et al., 1975).",
    "Mahler's work shaped later clinical thinking about autonomy and closeness. Some of its premises, especially the proposed early “autistic” and “symbiotic” phases, are disputed by infant research, which shows babies are socially responsive much earlier than her model assumed (Stern, 1985). Her historical use of “autistic” also has nothing to do with the contemporary autism spectrum. These issues are covered in [Mahler's separation-individuation theory](/articles/mahler-separation-individuation-theory).",
    "### Loevinger: maturing ways of making meaning",
    "Jane Loevinger approached development differently. Instead of tracking events or relationships, she tracked the structure of a person's thinking about themselves and others. Her stages move from impulsive and self-protective orientations, through conformity to group rules, toward greater self-awareness, nuance, and tolerance for ambiguity (Loevinger, 1976).",
    "She also built a measurement tool, the Washington University Sentence Completion Test, which scores how people complete sentence stems. Her model describes differences in psychological complexity, not intelligence, goodness, or human worth. The framework is explained in [Loevinger's stages of ego development](/articles/loevinger-stages-of-ego-development).",
    "## Structural models: how personality is organized",
    "Where stage models ask when, structural models ask how well integrated. Otto Kernberg, working in the psychoanalytic object relations tradition, proposed that personalities can be described by three structural criteria: how stable and integrated a person's sense of identity is, which defensive operations they rely on, and how well they can distinguish internal fantasy from external reality (Kernberg, 1967).",
    "From these criteria he described three broad levels: neurotic, borderline, and psychotic organization. At the higher level, identity is relatively integrated and defenses are more mature. At lower levels, identity can be fragmented, and defenses such as splitting become more prominent. Two cautions matter here:",
    "- Borderline personality organization is not [borderline personality disorder](/personality-disorders/borderline). One is a structural concept and the other is a diagnosis.\n- Psychotic personality organization is not the same as a psychotic disorder. It describes structure, not symptoms like hallucinations or delusions.",
    "Kernberg's model is influential in clinical training, though it is more clinical heuristic than empirically validated taxonomy. The detail belongs in [Kernberg's levels of personality organization](/articles/kernberg-levels-of-personality-organization). It also connects closely to [psychological defense mechanisms](/articles/defense-mechanisms-examples), which Kernberg grouped into primitive and higher-level operations, and to the broader [psychodynamic therapy](/articles/psychodynamic-therapy) tradition.",
    "## Adaptation models: patterns that protect",
    "Adaptation models start from a different question: what is this pattern for? Elinor Greenberg's framework describes borderline, narcissistic, and schizoid adaptations as organized survival strategies, each centered on a different pursuit: love, admiration, or safety (Greenberg, 2016). Each pattern carries its own interpersonal dilemma, a no-win bind around closeness, autonomy, or self-worth that the person tries to manage.",
    "This is a clinical framework, not a diagnostic system. It overlaps in vocabulary with borderline personality disorder, [narcissistic personality disorder](/personality-disorders/narcissistic), and [schizoid personality disorder](/personality-disorders/schizoid), but it does not replace those categories, and it is not a map from attachment styles to adaptations. Greenberg's framing is also deliberately non-pathologizing, treating patterns as strategies that once made sense. The full discussion is in [Greenberg's borderline, narcissistic, and schizoid adaptations](/articles/elinor-greenberg-personality-adaptations).",
    "## Trait and type models: measuring differences",
    "The empirical mainstream in personality psychology takes a different route. Instead of asking how a personality developed or what it protects, trait research asks how people reliably differ. The Big Five model measures five broad dimensions, and it is widely used in research because of its statistical support and cross-cultural replication. [What the Big Five actually measures](/articles/what-the-big-five-actually-measures) explains both its strengths and what it leaves out.",
    "Typologies like MBTI sort people into preference categories instead. It remains popular for self-reflection, though its scientific standing is contested, as discussed in [why your MBTI type isn't your personality](/articles/why-your-mbti-type-isnt-your-personality). Neither model is a developmental theory. They describe patterns at a given point in time, not how those patterns arose.",
    "## How the frameworks fit together",
    "The frameworks complement each other when used for what they are good at.",
    "| If you want to understand... | Look to... | Because it addresses... |\n| --- | --- | --- |\n| Life-stage tensions and identity questions | Erikson | Psychosocial tasks across the lifespan |\n| Early autonomy and closeness struggles | Mahler | Separation and individuation (historical framework) |\n| Growth in self-awareness and perspective-taking | Loevinger | Ego development and meaning-making |\n| Identity integration and reality testing | Kernberg | Structural organization |\n| Protective interpersonal strategies | Greenberg | Clinical adaptations |\n| Relational security and expectations | Attachment theory | Bonds and internal working models |\n| Stable individual differences | Big Five | Dimensional trait measurement |",
    "A single person could be described by several of these at once without contradiction. Someone might score high on the Big Five trait of neuroticism, be working through Erikson's identity questions, and show a strong anxious attachment pattern. These descriptions sit at different levels, so they cannot be collapsed into one label.",
    "## Defenses: the connective tissue",
    "Psychological defenses appear in almost every psychodynamic framework in this cluster. They are automatic ways of managing anxiety, conflict, or painful feelings. Everyone uses them, and the question is usually not whether but which ones and how flexibly.",
    "Developmental and structural theories tend to treat defenses as a marker of maturity: more rigid and distorting defenses on one end, more flexible and reality-sensitive ones on the other. This is a useful lens, though the evidence for tidy developmental ladders is mixed. See [defense mechanisms and examples](/articles/defense-mechanisms-examples) for a practical overview.",
    "## Can personality change?",
    "Yes, and the research is fairly consistent on this. Meta-analyses of longitudinal studies find that, on average, people become more emotionally stable, conscientious, and agreeable as they move through adulthood, with the largest shifts in young adulthood (Roberts et al., 2006). Individual trajectories vary widely, and change tends to be gradual rather than dramatic.",
    "Different frameworks explain change differently. Erikson emphasizes new life tasks, Loevinger emphasizes growing complexity of thought, and attachment researchers emphasize new relational experiences. Psychotherapy, major life transitions, and sustained effort can all contribute. For the broader evidence, see [can personality really change](/articles/can-personality-really-change).",
    "Change does not erase temperament, and it does not mean everything is endlessly malleable. A better frame is flexible within limits.",
    "## Traits versus disorders",
    "One distinction deserves its own mention. Personality traits exist on continuums, and most people's patterns, however pronounced, are not disorders. The DSM-5-TR diagnoses personality disorders only when enduring patterns cause significant distress or impairment and meet specific criteria (American Psychiatric Association, 2022). That requires professional assessment, not a developmental theory or a self-quiz.",
    "None of the frameworks in this cluster function as diagnostic checklists. For the difference in practice, read [personality traits versus personality disorders](/articles/personality-traits-vs-personality-disorders) and the [personality disorders overview](/personality-disorders).",
    "## Historical theory versus current evidence",
    "A responsible guide has to separate what is influential from what is well supported.",
    "- Erikson remains widely taught and has inspired empirical work on identity, though his stages describe a specific cultural context and are not universal timetables.\n- Mahler shaped clinical practice, but her infant phases are disputed by later developmental research.\n- Kernberg and Greenberg are clinical frameworks built from therapeutic experience, with limited experimental testing.\n- Loevinger has the most direct measurement tradition among the stage theorists, with ongoing debate about its validity and reach.\n- Attachment and trait research have the strongest empirical bases, though they cover less ground.",
    "Many of these theories also grew out of Western, mostly middle-class samples. [Cultural dimensions theory](/articles/cultural-dimensions-theory) is a useful reminder that ideals like independence and individuation are not valued equally everywhere.",
    "## What this means for self-awareness",
    "Understanding these frameworks is most useful as a way to ask better questions about yourself, not to assign yourself a stage or a label. Consider this hypothetical example.",
    "Imagine “Maya,” 34, who notices she withdraws whenever a relationship gets serious. One lens, attachment theory, might ask whether closeness triggers discomfort. Another, Erikson, might ask whether intimacy questions are colliding with unfinished identity questions. A trait lens might note she is high in introversion. None of these is the “right” answer. Each opens a different line of reflection, and a therapist could help her weigh them.",
    "A few practical habits follow:",
    "- Match the question to the framework. Ask about stable tendencies with trait models and about relational patterns with attachment models.\n- Hold labels loosely. A pattern that once protected you may no longer serve you, and either can be true.\n- Look for flexibility. Growth often shows up as a wider range of responses rather than a different personality.",
    "If you want to explore specific areas, the pages on [secure attachment](/attachment/secure), [what resilience really means](/articles/what-resilience-really-means), and [emotional intelligence](/articles/emotional-intelligence-what-it-is-and-isnt) offer more grounded starting points.",
    "## Frequently Asked Questions",
    "### What are the main theories of personality development?",
    "The most influential include Erikson's psychosocial stages, Mahler's separation-individuation theory, Loevinger's ego development stages, Kernberg's levels of personality organization, Greenberg's personality adaptations, and Bowlby's attachment theory. They address different questions, so they are complementary rather than competing.",
    "### What are the stages of personality development?",
    "There is no single universal set of stages. Erikson describes eight psychosocial stages across the lifespan, Mahler describes early childhood subphases, and Loevinger describes stages of ego development. Each uses its own criteria and should be read as a framework, not a fixed timetable.",
    "### Does childhood determine adult personality?",
    "No. Early experiences matter, but they interact with temperament, genetics, culture, and later relationships. Research shows meaningful continuity as well as meaningful change into adulthood.",
    "### Can adults still change their personality?",
    "Yes, gradually. Longitudinal research shows average shifts in traits like emotional stability and conscientiousness during adulthood, and therapy and life experience can contribute to further change.",
    "### Are these theories diagnostic tools?",
    "No. They are educational and clinical frameworks, not checklists. Only a qualified professional can assess whether a pattern meets criteria for a personality disorder.",
    "## The Dossier Connection",
    "Personality development theories describe how patterns form. Self-reflection starts with noticing what yours look like today. The [free personality assessment library](/tests) offers educational tools that can help you explore traits, attachment tendencies, and emotional skills. They are for self-reflection, not clinical evaluation, and they work best as prompts for questions rather than final answers.",
    "## Related Dossiers",
    "- [Kernberg's levels of personality organization](/articles/kernberg-levels-of-personality-organization): how identity integration, defenses, and reality testing distinguish neurotic, borderline, and psychotic structures.\n- [Erikson's eight stages of psychosocial development](/articles/erikson-stages-of-psychosocial-development): a lifespan tour of the tensions that shape identity, relationships, and meaning.\n- [Mahler's separation-individuation theory](/articles/mahler-separation-individuation-theory): the historical model of how early bonds relate to adult autonomy and closeness.",
    "## References & Further Reading",
    "American Psychiatric Association. (2022). Diagnostic and statistical manual of mental disorders (5th ed., text rev.). https://doi.org/10.1176/appi.books.9780890425787",
    "Bowlby, J. (1969). Attachment and loss: Vol. 1. Attachment. Basic Books.",
    "Erikson, E. H. (1950). Childhood and society. W. W. Norton.",
    "Fraley, R. C., & Roisman, G. I. (2019). The development of adult attachment styles: Four lessons. Current Opinion in Psychology, 25, 26–30.",
    "Greenberg, E. (2016). Borderline, narcissistic, and schizoid adaptations: The pursuit of love, admiration, and safety. Greenbrier Press.",
    "Kernberg, O. F. (1967). Borderline personality organization. Journal of the American Psychoanalytic Association, 15(3), 641–685. https://doi.org/10.1177/000306516701500309",
    "Loevinger, J. (1976). Ego development: Conceptions and theories. Jossey-Bass.",
    "Mahler, M. S., Pine, F., & Bergman, A. (1975). The psychological birth of the human infant: Symbiosis and individuation. Basic Books.",
    "Roberts, B. W., Walton, K. E., & Viechtbauer, W. (2006). Patterns of mean-level change in personality traits across the life course: A meta-analysis of longitudinal studies. Psychological Bulletin, 132(1), 1–25. https://doi.org/10.1037/0033-2909.132.1.1",
    "Stern, D. N. (1985). The interpersonal world of the infant: A view from psychoanalysis and developmental psychology. Basic Books.",
    "## Educational Disclaimer",
    "This article is for educational purposes only. The developmental, structural, and adaptation frameworks described here are theoretical and clinical models, not diagnostic tools, and they are not a substitute for individualized professional assessment. If you are struggling with distress or relationship patterns, a licensed mental health professional can offer an evaluation suited to your situation.",
  ],
};

const canonical = "https://www.cosmicdossier.com/guides/personality-development";
const faq = [
  {
    "@type": "Question",
    name: "What are the main theories of personality development?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "The most influential include Erikson's psychosocial stages, Mahler's separation-individuation theory, Loevinger's ego development stages, Kernberg's levels of personality organization, Greenberg's personality adaptations, and Bowlby's attachment theory. They address different questions, so they are complementary rather than competing.",
    },
  },
  {
    "@type": "Question",
    name: "What are the stages of personality development?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "There is no single universal set of stages. Erikson describes eight psychosocial stages across the lifespan, Mahler describes early childhood subphases, and Loevinger describes stages of ego development. Each uses its own criteria and should be read as a framework, not a fixed timetable.",
    },
  },
  {
    "@type": "Question",
    name: "Does childhood determine adult personality?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "No. Early experiences matter, but they interact with temperament, genetics, culture, and later relationships. Research shows meaningful continuity as well as meaningful change into adulthood.",
    },
  },
  {
    "@type": "Question",
    name: "Can adults still change their personality?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes, gradually. Longitudinal research shows average shifts in traits like emotional stability and conscientiousness during adulthood, and therapy and life experience can contribute to further change.",
    },
  },
  {
    "@type": "Question",
    name: "Are these theories diagnostic tools?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "No. They are educational and clinical frameworks, not checklists. Only a qualified professional can assess whether a pattern meets criteria for a personality disorder.",
    },
  },
];

export const Route = createFileRoute("/guides/personality-development")({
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
  return value.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, i) => {
    const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
    return match ? (
      <a key={i} href={match[2]} className="text-primary underline">
        {match[1]}
      </a>
    ) : (
      part
    );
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
          <SectionTitle as="h1">{article.title}</SectionTitle>
          <p className="mt-5 text-lg leading-relaxed text-foreground/75">{article.excerpt}</p>
          <p className="mt-4 text-xs text-muted-foreground">
            {article.readTime} · Cosmic Dossier Editorial
          </p>
        </header>
        <div className="mt-10 space-y-5 leading-relaxed text-foreground/80">
          {article.content.map((paragraph, index) => {
            if (paragraph === "## Defenses: the connective tissue")
              return (
                <div key={index}>
                  <FrameworkFinderWidget />
                  <h2 className="mt-10 text-xl font-semibold text-gold">{paragraph.slice(3)}</h2>
                </div>
              );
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
            if (paragraph.startsWith("This article is for educational purposes only."))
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
