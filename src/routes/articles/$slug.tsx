import { ArticleFigure } from "@/components/cosmic/ArticleFigure";
import { articleIllustrations } from "@/lib/article-illustrations";
import { MoodRelated } from "@/components/cosmic/MoodRelated";
// Copyright (c) Lovable. All rights reserved.
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { articleBySlug, dossierArticles } from "@/lib/articles";
import { SOCIAL_MECHANICS_CATEGORY } from "@/lib/socialMechanicsArticles";
import { PSYCHOLOGICAL_PHENOMENA_CATEGORY } from "@/lib/psychologicalPhenomenaArticles";
import { PERSONALITY_DISORDERS } from "@/lib/personality-disorders";
import { therapyDisorderLinks } from "@/lib/therapyDisorderLinks";
import { DEPTH_GUIDES, depthGuideAssessments, depthGuideRelatedSlugs } from "@/lib/depthGuides";
import { TESTS } from "@/lib/tests";

const imageDimensions: Record<string, { width: number; height: number }> = {
  "1d506ddb-0db9-4396-91e8-22f26b306009.webp": { width: 1774, height: 887 },
  "2fc240fc-ed35-46d3-b232-dc8c9f3a834a.webp": { width: 1312, height: 1199 },
  "bdcc1a88-6f5b-4d0d-b247-fefb698e1842.webp": { width: 1312, height: 1199 },
  "230f8e75-5d45-4a68-9c59-b27b227121cc.webp": { width: 1312, height: 1199 },
  "schwartz-editorial.webp": { width: 724, height: 724 },
  "hayes-editorial.webp": { width: 725, height: 724 },
  "foa-editorial.webp": { width: 724, height: 724 },
  "family-pioneers-editorial.webp": { width: 960, height: 640 },
  "satir-editorial.webp": { width: 960, height: 960 },
  "breuer-editorial.webp": { width: 960, height: 1051 },
  "meyer-editorial.webp": { width: 960, height: 1051 },
  "cbt-pioneers-editorial.webp": { width: 1440, height: 960 },
  "rogers-editorial.webp": { width: 1448, height: 1086 },
  "existential-pioneers-editorial.webp": { width: 1448, height: 1086 },
  "gestalt-pioneers-editorial.webp": { width: 1448, height: 1086 },
  "kernberg-editorial.webp": { width: 960, height: 1051 },
  "erikson-editorial.webp": { width: 960, height: 1058 },
  "freud-editorial.webp": { width: 960, height: 1051 },
  "jung-editorial.webp": { width: 960, height: 1051 },
  "masterson-editorial.webp": { width: 960, height: 1050 },
  "greenberg-editorial.webp": { width: 960, height: 1020 },
  "mahler-editorial.webp": { width: 960, height: 1048 },
  "loevinger-editorial.webp": { width: 960, height: 982 },
};

const compactArticleTitles: Record<string, string> = {
  "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder": "Psychopathy, Sociopathy & ASPD",
  "personality-traits-vs-personality-disorders": "Personality Traits vs. Personality Disorders",
  "emotional-intelligence-what-it-is-and-isnt": "Emotional Intelligence: What It Really Means",
  "can-your-mbti-type-change": "Can Your MBTI Type Change?",
  "cognitive-functions-explained": "MBTI Cognitive Functions Explained",
  "infj-vs-infp": "INFJ vs. INFP: Key Differences",
  "cognitive-function-stacks": "MBTI Cognitive Function Stacks",
  "avoidance-vs-healthy-independence": "Avoidance vs. Healthy Independence",
  "what-actually-happens-during-an-attachment-trigger":
    "What Happens During an Attachment Trigger?",
  "the-two-dimensions-of-attachment": "The Two Dimensions of Attachment",
  "the-five-love-languages": "The Five Love Languages Explained",
  "why-anxious-and-avoidant-people-become-addicted-to-each-other":
    "Anxious-Avoidant Relationship Dynamics",
  "why-someone-can-love-you-and-still-push-you-away": "Why People Push Away Those They Love",
  "codependency-vs-anxious-attachment": "Codependency vs. Anxious Attachment",
  "why-intermittent-reinforcement-makes-relationships-feel-addictive":
    "Intermittent Reinforcement in Relationships",
  "love-bombing-trauma-bonding-toxic-relationships": "Love Bombing and Trauma Bonding",
  "why-avoidant-people-pull-away-when-they-care": "Why Avoidant People Pull Away",
  "disorganized-fearful-avoidant-attachment": "Disorganized (Fearful-Avoidant) Attachment",
  "karpman-drama-triangle": "The Karpman Drama Triangle",
  "saturn-chiron-nodes-synastry": "Saturn, Chiron & Nodes in Synastry",
  "hard-aspects-in-synastry": "Hard Aspects in Synastry",
  "synastry-house-overlays": "Synastry House Overlays Explained",
  "sun-moon-rising-chart-rulers": "Sun, Moon, Rising & Chart Rulers",
  "synastry-chart-explained": "Synastry Charts Explained",
  "masterson-developmental-self-object-relations": "James Masterson: The Real Self & Defenses",
  "elinor-greenberg-personality-adaptations": "Elinor Greenberg: Personality Adaptations",
  "kernberg-levels-of-personality-organization": "Kernberg: Levels of Personality Organization",
  "mahler-separation-individuation-theory": "Mahler's Separation-Individuation Theory",
  "loevinger-stages-of-ego-development": "Loevinger's Stages of Ego Development",
  "erikson-stages-of-psychosocial-development": "Erikson's Stages of Psychosocial Development",
};

const therapyCategory = "Therapy & Treatment Approaches";
const therapyDate = "2026-11-30";
const allArticles = dossierArticles;
const depthGuideSlugs = new Set(DEPTH_GUIDES.map((article) => article.slug));
const clinicalContrasts: Record<string, [string, string, string][]> = {
  "what-actually-happens-during-an-attachment-trigger": [
    [
      "borderline",
      "An acute attachment trigger does not establish",
      "which involves broader, enduring instability in identity, relationships and affect.",
    ],
    [
      "paranoid",
      "Situational distrust during a trigger differs from",
      "which involves pervasive, disproportionate suspicion across contexts.",
    ],
  ],
  "avoidance-vs-healthy-independence": [
    [
      "avoidant",
      "Attachment-based withdrawal is distinct from",
      "which involves pervasive social inhibition, inadequacy and fear of rejection.",
    ],
    [
      "schizoid",
      "Fear-driven distancing differs from",
      "where limited desire for close relationships and restricted emotional expression are central features.",
    ],
  ],
  "why-some-people-need-reassurance-constantly": [
    [
      "dependent",
      "Reassurance seeking alone is not",
      "which involves an enduring excessive need for care, submissiveness and difficulty making independent decisions.",
    ],
    [
      "borderline",
      "An anxious reassurance loop is distinct from",
      "where abandonment fears may occur within broader identity, emotional and interpersonal instability.",
    ],
  ],
  "the-psychology-of-people-pleasing": [
    [
      "dependent",
      "Relational appeasement alone does not establish",
      "which involves pervasive dependency and difficulty acting independently.",
    ],
    [
      "histrionic",
      "Seeking approval is not equivalent to",
      "which involves pervasive excessive emotional expression and attention seeking with significant impairment.",
    ],
  ],
  "the-pursuer-distancer-cycle-explained": [
    [
      "borderline",
      "Even intense pursuit during conflict does not establish",
      "which requires a broader enduring pattern of identity, affective and interpersonal instability.",
    ],
    [
      "avoidant",
      "Withdrawal during relationship conflict is not equivalent to",
      "which involves pervasive inadequacy, social inhibition and fear of negative evaluation.",
    ],
  ],
};
const clinicalBoundaries: Record<string, string> = {
  paranoid: "Ordinary caution or trauma-related vigilance is not pervasive, impairing distrust.",
  schizoid:
    "Introversion and chosen solitude are not pervasive interpersonal detachment with impairment.",
  schizotypal:
    "Unconventional interests or isolated unusual experiences do not establish this broader clinical pattern.",
  antisocial:
    "Occasional impulsivity or rule-breaking is distinct from enduring rights violations with specific developmental requirements.",
  borderline:
    "Emotional distress or attachment insecurity alone does not establish broader identity, affective and interpersonal instability.",
  histrionic:
    "Expressiveness and wanting approval are distinct from pervasive, impairing attention-seeking patterns.",
  narcissistic:
    "Confidence and ambition are not equivalent to pervasive grandiosity, entitlement and empathy difficulties.",
  avoidant:
    "Shyness or situational avoidance alone is distinct from pervasive social inhibition and inadequacy.",
  dependent:
    "Seeking support is not equivalent to enduring, impairing dependency and submissiveness.",
  "obsessive-compulsive":
    "Conscientiousness or occasional perfectionism is distinct from pervasive, impairing rigidity and control.",
};

const attachmentComparisons: Record<string, string[][]> = {
  "what-actually-happens-during-an-attachment-trigger": [
    ["Pattern", "Possible interpretation", "Emotion", "Behavior", "Regulation"],
    [
      "Secure",
      "Uncertainty is tolerable",
      "Concern",
      "Clarify and reconnect",
      "Check evidence; ask directly",
    ],
    [
      "Anxious",
      "Connection may be threatened",
      "Fear or urgency",
      "Seek repeated contact",
      "Pause; distinguish facts from predictions",
    ],
    [
      "Avoidant",
      "Closeness may threaten autonomy",
      "Discomfort or overwhelm",
      "Minimize needs or withdraw",
      "Name the need; communicate a return time",
    ],
  ],
  "avoidance-vs-healthy-independence": [
    ["Feature", "Defensive distancing", "Healthy independence"],
    ["Communication", "Avoids discussing needs", "Expresses preferences directly"],
    ["Conflict", "Repeatedly leaves issues unresolved", "Takes breaks and returns"],
    ["Vulnerability", "Habitually minimizes distress", "Shares selectively when appropriate"],
    ["Boundaries", "Rigid disengagement", "Flexible, clear limits"],
    ["Interdependence", "Resists relying on others", "Can give and receive support"],
  ],
  "why-some-people-need-reassurance-constantly": [
    ["Feature", "Healthy reassurance", "Repetitive reassurance loop"],
    ["Driver", "Connection or missing information", "Urgent need for certainty"],
    ["Duration", "Answer often resolves the question", "Relief fades and checking resumes"],
    ["Partner response", "Warmth and useful information", "Warmth with limits on repetition"],
    ["Next step", "Return to ordinary activity", "Practice tolerating uncertainty"],
  ],
  "the-psychology-of-people-pleasing": [
    ["Feature", "Freely chosen kindness", "Fear-driven accommodation"],
    ["Motivation", "Care and personal values", "Avoid anticipated disapproval"],
    ["Resentment", "Usually manageable", "May accumulate after unwanted commitments"],
    ["Boundaries", "Can decline or negotiate", "Feels unable to refuse"],
    ["Consequences", "Mutual support", "Exhaustion or self-silencing"],
  ],
  "the-pursuer-distancer-cycle-explained": [
    ["Feature", "Pursuer tendency", "Distancer tendency"],
    ["Possible fear", "Loss of connection", "Loss of autonomy or overwhelm"],
    ["Behavior", "Presses for discussion", "Reduces engagement"],
    ["Need", "Reliable responsiveness", "Manageable space"],
    ["De-escalation", "Respect a timed break", "Communicate and return"],
  ],
};

const normalizedReferenceSlugs = new Set([
  "karpman-drama-triangle",
  "codependency-vs-anxious-attachment",
  "love-bombing-trauma-bonding-toxic-relationships",
  "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
  "cognitive-functions-explained",
]);

const readingReferences: Record<string, string[]> = {
  "what-actually-happens-during-an-attachment-trigger": [
    "Hazan, C., & Shaver, P. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511–524. DOI: 10.1037/0022-3514.52.3.511.",
    "Mikulincer, M., & Shaver, P. R. (2016). Attachment in adulthood: Structure, dynamics, and change (2nd ed.). Guilford Press.",
    "Bartholomew, K., & Horowitz, L. M. (1991). Attachment styles among young adults: A test of a four-category model. Journal of Personality and Social Psychology, 61(2), 226–244. DOI: 10.1037/0022-3514.61.2.226.",
  ],
  "avoidance-vs-healthy-independence": [
    "Bartholomew, K., & Horowitz, L. M. (1991). Attachment styles among young adults: A test of a four-category model. Journal of Personality and Social Psychology, 61(2), 226–244. DOI: 10.1037/0022-3514.61.2.226.",
    "Mikulincer, M., & Shaver, P. R. (2016). Attachment in adulthood: Structure, dynamics, and change (2nd ed.). Guilford Press.",
    "Hazan, C., & Shaver, P. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511–524. DOI: 10.1037/0022-3514.52.3.511.",
  ],
  "why-some-people-need-reassurance-constantly": [
    "Hazan, C., & Shaver, P. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511–524. DOI: 10.1037/0022-3514.52.3.511.",
    "Mikulincer, M., & Shaver, P. R. (2016). Attachment in adulthood: Structure, dynamics, and change (2nd ed.). Guilford Press.",
    "Joiner, T. E., Metalsky, G. I., Katz, J., & Beach, S. R. H. (1999). Depression and excessive reassurance-seeking. Psychological Inquiry, 10, 269–278. DOI: 10.1207/S15327965PLI1004_1.",
    "Starr, L. R., & Davila, J. (2008). Excessive reassurance seeking, depression, and interpersonal rejection: A meta-analytic review. Journal of Abnormal Psychology, 117(4), 762–775. DOI: 10.1037/a0013866.",
  ],
  "the-psychology-of-people-pleasing": [
    "Mikulincer, M., & Shaver, P. R. (2016). Attachment in adulthood: Structure, dynamics, and change (2nd ed.). Guilford Press.",
    "Assor, A., Roth, G., & Deci, E. L. (2004). The emotional costs of parents’ conditional regard: A self-determination theory analysis. Journal of Personality, 72(1), 47–88. DOI: 10.1111/j.0022-3506.2004.00256.x.",
    "Jack, D. C., & Dill, D. (1992). The Silencing the Self Scale: Schemas of intimacy associated with depression in women. Psychology of Women Quarterly, 16(1), 97–106. DOI: 10.1111/j.1471-6402.1992.tb00242.x.",
  ],
  "the-pursuer-distancer-cycle-explained": [
    "Mikulincer, M., & Shaver, P. R. (2016). Attachment in adulthood: Structure, dynamics, and change (2nd ed.). Guilford Press.",
    "Christensen, A., & Heavey, C. L. (1990). Gender and social structure in the demand/withdraw pattern of marital conflict. Journal of Personality and Social Psychology, 59(1), 73–81. DOI: 10.1037/0022-3514.59.1.73.",
    "Schrodt, P., Witt, P. L., & Shimkowski, J. R. (2014). A meta-analytical review of the demand/withdraw pattern of interaction and its associations with individual, relational, and communicative outcomes. Communication Monographs, 81(1), 28–58. DOI: 10.1080/03637751.2013.813632.",
  ],
  "infj-vs-infp": [
    "McCrae, R. R., & Costa, P. T., Jr. (1989). Reinterpreting the Myers-Briggs Type Indicator from the perspective of the five-factor model of personality. Journal of Personality, 57, 17–40. DOI: 10.1111/j.1467-6494.1989.tb00759.x.",
    "Pittenger, D. J. (2005). Cautionary comments regarding the Myers-Briggs Type Indicator. Consulting Psychology Journal: Practice and Research, 57(3), 210. DOI: 10.1037/1065-9293.57.3.210.",
    "McCrae, R. R., & John, O. P. (1992). An introduction to the five-factor model and its applications. Journal of Personality, 60, 175–215. DOI: 10.1111/j.1467-6494.1992.tb00970.x.",
  ],
  "cognitive-functions-explained": [
    "Jung, C. G. (1971). Psychological types (R. F. C. Hull, Trans.; Collected Works, Vol. 6). Princeton University Press. (Original work published 1921.) DOI: 10.1515/9781400850860.",
    "McCrae, R. R., & Costa, P. T., Jr. (1989). Reinterpreting the Myers-Briggs Type Indicator from the perspective of the five-factor model of personality. Journal of Personality, 57(1), 17–40. DOI: 10.1111/j.1467-6494.1989.tb00759.x.",
    "Pittenger, D. J. (2005). Cautionary comments regarding the Myers-Briggs Type Indicator. Consulting Psychology Journal: Practice and Research, 57(3), 210–221. DOI: 10.1037/1065-9293.57.3.210.",
    "McCrae, R. R., & John, O. P. (1992). An introduction to the five-factor model and its applications. Journal of Personality, 60(2), 175–215. DOI: 10.1111/j.1467-6494.1992.tb00970.x.",
    "Stein, R., & Swan, A. B. (2019). Evaluating the validity of Myers-Briggs Type Indicator theory: A teaching tool and window into intuitive psychology. Social and Personality Psychology Compass, 13(2), e12434. DOI: 10.1111/spc3.12434.",
  ],
  "can-your-mbti-type-change": [
    "McCrae, R. R., & Costa, P. T., Jr. (1989). Reinterpreting the Myers-Briggs Type Indicator from the perspective of the five-factor model of personality. Journal of Personality, 57, 17–40. DOI: 10.1111/j.1467-6494.1989.tb00759.x.",
    "Pittenger, D. J. (2005). Cautionary comments regarding the Myers-Briggs Type Indicator. Consulting Psychology Journal: Practice and Research, 57(3), 210. DOI: 10.1037/1065-9293.57.3.210.",
    "McCrae, R. R., & John, O. P. (1992). An introduction to the five-factor model and its applications. Journal of Personality, 60, 175–215. DOI: 10.1111/j.1467-6494.1992.tb00970.x.",
    "Costa, P. T., Jr., & McCrae, R. R. (2006). Age changes in personality and their origins. Psychological Bulletin, 132, 26–28. DOI: 10.1037/0033-2909.132.1.26.",
  ],
  "karpman-drama-triangle": [
    "Karpman, S. B. (1968). Fairy tales and script drama analysis. Transactional Analysis Bulletin, 7(26), 39–43.",
    "Choy, A. (1990). The Winner's Triangle. Transactional Analysis Journal, 20(1), 40–46. DOI: 10.1177/036215379002000105.",
    "Berne, E. (1961). Transactional analysis in psychotherapy: A systematic individual and social psychiatry. Grove Press.",
    "Vos, J., & van Rijn, B. (2022). The effectiveness of transactional analysis treatments and their predictors: A systematic literature review and explorative meta-analysis. Journal of Humanistic Psychology. DOI: 10.1177/00221678221117111.",
  ],
  "codependency-vs-anxious-attachment": [
    "Dear, G. E., & Roberts, C. M. (2005). Validation of the Holyoake Codependency Index. The Journal of Psychology, 139(4), 293–314. DOI: 10.3200/JRLP.139.4.293-314.",
    "Dear, G. E., & Roberts, C. M. (2000). The Holyoake Codependency Index: Investigation of the factor structure and psychometric properties. Psychological Reports, 87(3 Pt 1), 991–1002. DOI: 10.2466/pr0.2000.87.3.991.",
    "Bartholomew, K., & Horowitz, L. M. (1991). Attachment styles among young adults: A test of a four-category model. Journal of Personality and Social Psychology, 61(2), 226–244. DOI: 10.1037/0022-3514.61.2.226.",
    "Mikulincer, M., & Shaver, P. R. (2016). Attachment in adulthood: Structure, dynamics, and change (2nd ed.). Guilford Press.",
    "Fraley, R. C., Waller, N. G., & Brennan, K. A. (2000). An item response theory analysis of self-report measures of adult attachment. Journal of Personality and Social Psychology, 78(2), 350–365. DOI: 10.1037/0022-3514.78.2.350.",
  ],
  "love-bombing-trauma-bonding-toxic-relationships": [
    "Dutton, D. G., & Painter, S. L. (1981). Traumatic bonding: The development of emotional attachments in battered women and other relationships of intermittent abuse. Victimology, 6, 139–155.",
    "Dutton, D. G., & Painter, S. (1993). Emotional attachments in abusive relationships: A test of traumatic bonding theory. Violence and Victims, 8(2), 105–120. DOI: 10.1891/0886-6708.8.2.105.",
    "Ferster, C. B., & Skinner, B. F. (1957). Schedules of reinforcement. Appleton-Century-Crofts.",
    "Lohmann, S., Cowlishaw, S., Ney, L., O'Donnell, M., & Felmingham, K. (2024). The trauma and mental health impacts of coercive control: A systematic review and meta-analysis. Trauma, Violence, & Abuse, 25(1), 630–647. DOI: 10.1177/15248380231162972.",
    "World Health Organization. (2013). Responding to intimate partner violence and sexual violence against women: WHO clinical and policy guidelines. World Health Organization.",
  ],
  "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder": [
    "American Psychiatric Association. (2022). Diagnostic and statistical manual of mental disorders (5th ed., text rev.). American Psychiatric Association Publishing. DOI: 10.1176/appi.books.9780890425787.",
    "Hare, R. D. (2003). The Hare Psychopathy Checklist–Revised (2nd ed.). Multi-Health Systems.",
    "Skeem, J. L., Polaschek, D. L. L., Patrick, C. J., & Lilienfeld, S. O. (2011). Psychopathic personality: Bridging the gap between scientific evidence and public policy. Psychological Science in the Public Interest, 12(3), 95–162. DOI: 10.1177/1529100611426706.",
    "Patrick, C. J., Fowles, D. C., & Krueger, R. F. (2009). Triarchic conceptualization of psychopathy: Developmental origins of disinhibition, boldness, and meanness. Development and Psychopathology, 21(3), 913–938. DOI: 10.1017/S0954579409000492.",
    "Patrick, C. J. (2022). Psychopathy: Current knowledge and future directions. Annual Review of Clinical Psychology, 18, 387–415. DOI: 10.1146/annurev-clinpsy-072720-012851.",
  ],
};

const portraits = {
  "masterson-developmental-self-object-relations": {
    file: "masterson-editorial.webp",
    caption:
      "James F. Masterson. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
    alt: "AI-generated editorial illustration of James F. Masterson",
  },
  "elinor-greenberg-personality-adaptations": {
    file: "greenberg-editorial.webp",
    caption:
      "Elinor Greenberg. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
    alt: "AI-generated editorial illustration of Elinor Greenberg",
  },
  "mahler-separation-individuation-theory": {
    file: "mahler-editorial.webp",
    caption:
      "Margaret Mahler. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
    alt: "AI-generated editorial illustration of Margaret Mahler",
  },
  "loevinger-stages-of-ego-development": {
    file: "loevinger-editorial.webp",
    caption:
      "Jane Loevinger. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
    alt: "AI-generated editorial illustration of Jane Loevinger",
  },
  "kernberg-levels-of-personality-organization": {
    file: "kernberg-editorial.webp",
    caption:
      "Otto Kernberg. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
    alt: "AI-generated editorial illustration of Otto Kernberg",
  },
  "erikson-stages-of-psychosocial-development": {
    file: "erikson-editorial.webp",
    caption:
      "Erik Erikson. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
    alt: "AI-generated editorial illustration of Erik Erikson",
  },
  "sigmund-freud-theories-explained": {
    file: "freud-editorial.webp",
    caption:
      "Sigmund Freud. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
    alt: "AI-generated editorial illustration of Sigmund Freud",
  },
  "carl-jung-theories-explained": {
    file: "jung-editorial.webp",
    caption:
      "Carl Gustav Jung. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
    alt: "AI-generated editorial illustration of Carl Gustav Jung",
  },
} satisfies Record<string, { file: string; caption: string; alt: string }>;

type TherapyPortrait = {
  file: string;
  caption: string;
  alt: string;
  source?: string;
  note?: string;
  editorial?: boolean;
};

const therapyPortraits: Record<string, TherapyPortrait[]> = {
  "somatic-experiencing-therapy": [
    {
      file: "bdcc1a88-6f5b-4d0d-b247-fefb698e1842.webp",
      caption:
        "Peter A. Levine. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Peter A. Levine",
      editorial: true,
    },
  ],
  "internal-family-systems-ifs-therapy": [
    {
      file: "schwartz-editorial.webp",
      caption:
        "Richard C. Schwartz. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Richard C. Schwartz",
      editorial: true,
      note: "This illustration does not imply endorsement by Dr. Schwartz or the IFS Institute.",
    },
  ],
  "emotionally-focused-therapy-eft": [
    {
      file: "1d506ddb-0db9-4396-91e8-22f26b306009.webp",
      caption:
        "Sue Johnson and Leslie (Les) Greenberg. AI-generated editorial illustrations commissioned by Cosmic Dossier; not archival photographs.",
      alt: "Two-panel AI-generated editorial illustration of Sue Johnson and Les Greenberg",
      editorial: true,
    },
  ],
  "emdr-therapy": [
    {
      file: "2fc240fc-ed35-46d3-b232-dc8c9f3a834a.webp",
      caption:
        "Francine Shapiro. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Francine Shapiro",
      editorial: true,
    },
  ],
  "acceptance-and-commitment-therapy-act": [
    {
      file: "hayes-editorial.webp",
      caption:
        "Steven C. Hayes. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Steven C. Hayes",
      editorial: true,
    },
  ],
  "exposure-therapy": [
    {
      file: "foa-editorial.webp",
      caption:
        "Edna B. Foa. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Edna B. Foa",
      editorial: true,
    },
  ],
  "family-systems-therapy": [
    {
      file: "family-pioneers-editorial.webp",
      caption:
        "Braulio Montalvo, Salvador Minuchin, and Jay Haley. AI-generated editorial illustration commissioned by Cosmic Dossier; an imagined gathering, not a historical event or archival photograph.",
      alt: "AI-generated editorial illustration of Braulio Montalvo, Salvador Minuchin, and Jay Haley",
      editorial: true,
    },
    {
      file: "satir-editorial.webp",
      caption:
        "Virginia Satir. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Virginia Satir",
      editorial: true,
    },
  ],
  "psychodynamic-therapy": [
    {
      file: "breuer-editorial.webp",
      caption:
        "Josef Breuer. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Josef Breuer",
      editorial: true,
    },
    portraits["sigmund-freud-theories-explained"],
  ],
  "jungian-therapy": [portraits["carl-jung-theories-explained"]],
  "interpersonal-therapy-ipt": [
    {
      file: "meyer-editorial.webp",
      caption:
        "Adolf Meyer. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Adolf Meyer",
      editorial: true,
    },
  ],
  "cognitive-behavioral-therapy-cbt": [
    {
      file: "cbt-pioneers-editorial.webp",
      caption:
        "Ivan Pavlov, John B. Watson, B. F. Skinner and Aaron T. Beck. AI-generated editorial illustration commissioned by Cosmic Dossier. An imagined gathering representing the intellectual foundations of cognitive behavioral therapy, not a historical event or archival photograph.",
      alt: "Imagined editorial group portrait of Pavlov, Watson, Skinner and Beck",
      editorial: true,
    },
  ],
  "dialectical-behavior-therapy-dbt": [
    {
      file: "230f8e75-5d45-4a68-9c59-b27b227121cc.webp",
      caption:
        "Marsha Linehan. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Marsha Linehan",
      editorial: true,
    },
  ],
  "gestalt-therapy": [
    {
      file: "gestalt-pioneers-editorial.webp",
      caption:
        "Fritz Perls and Paul Goodman. AI-generated editorial illustration commissioned by Cosmic Dossier; an imagined gathering, not a historical event or archival photograph.",
      alt: "AI-generated editorial illustration of Fritz Perls and Paul Goodman",
      editorial: true,
    },
  ],
  "existential-therapy": [
    {
      file: "existential-pioneers-editorial.webp",
      caption:
        "Ludwig Binswanger and Viktor Frankl. AI-generated editorial illustration commissioned by Cosmic Dossier; an imagined gathering, not a historical event or archival photograph.",
      alt: "AI-generated editorial illustration of Ludwig Binswanger and Viktor Frankl",
      editorial: true,
    },
  ],
  "person-centered-therapy-rogerian": [
    {
      file: "rogers-editorial.webp",
      caption:
        "Carl Rogers. AI-generated editorial illustration commissioned by Cosmic Dossier; not an archival photograph.",
      alt: "AI-generated editorial illustration of Carl Rogers",
      editorial: true,
    },
  ],
};

const personalityCategories = new Set([
  "Personality & MBTI",
  "Personality",
  "Psychology & Personality",
  "Sensitivity & Emotional Style",
]);

// Editorial overrides provide complementary reading without repeating the contextual cards.
const moreFileSlugs: Record<string, string[]> = {
  "pareidolia-why-we-see-faces": [
    "psychology-of-anthropomorphism-attachment-ai",
    "limerence-vs-love-psychology",
    "why-some-people-overanalyze-everything",
  ],
  "limerence-vs-love-psychology": [
    "psychology-of-anthropomorphism-attachment-ai",
    "codependency-vs-anxious-attachment",
    "why-some-people-need-reassurance-constantly",
  ],
  "psychology-of-anthropomorphism-attachment-ai": [
    "the-two-dimensions-of-attachment",
    "why-some-people-need-reassurance-constantly",
    "why-some-people-have-extremely-strong-inner-worlds",
  ],
  "mbti-vs-big-five-whats-the-difference": [
    "what-the-big-five-actually-measures",
    "why-your-mbti-type-isnt-your-personality",
    "can-personality-really-change",
  ],
  "why-your-mbti-type-isnt-your-personality": [
    "mbti-vs-big-five-whats-the-difference",
    "what-the-big-five-actually-measures",
    "can-personality-really-change",
  ],
  "can-personality-really-change": [
    "what-the-big-five-actually-measures",
    "why-your-mbti-type-isnt-your-personality",
    "what-resilience-really-means",
  ],
  "what-the-big-five-actually-measures": [
    "can-personality-really-change",
    "what-hexaco-adds-to-the-big-five",
    "personality-traits-vs-personality-disorders",
  ],
  "introversion-vs-social-anxiety": [
    "what-the-big-five-actually-measures",
    "personality-traits-vs-personality-disorders",
    "the-orchid-hypothesis-sensitivity-as-temperament",
  ],
  "why-some-people-overanalyze-everything": [
    "openness-neuroticism-and-the-overthinking-brain",
    "why-some-people-have-extremely-strong-inner-worlds",
    "what-resilience-really-means",
  ],
  "openness-neuroticism-and-the-overthinking-brain": [
    "what-the-big-five-actually-measures",
    "why-some-people-overanalyze-everything",
    "why-some-people-have-extremely-strong-inner-worlds",
  ],
  "secure-attachment-vs-emotional-detachment": [
    "avoidance-vs-healthy-independence",
    "what-actually-happens-during-an-attachment-trigger",
    "disorganized-fearful-avoidant-attachment",
  ],
  "why-some-people-have-extremely-strong-inner-worlds": [
    "openness-neuroticism-and-the-overthinking-brain",
    "why-some-people-overanalyze-everything",
    "what-the-big-five-actually-measures",
  ],
  "why-two-people-with-the-same-mbti-type-can-be-completely-different": [
    "why-your-mbti-type-isnt-your-personality",
    "mbti-vs-big-five-whats-the-difference",
    "cognitive-function-stacks",
  ],
  "the-orchid-hypothesis-sensitivity-as-temperament": [
    "what-high-sensitivity-actually-is",
    "introversion-vs-social-anxiety",
    "openness-neuroticism-and-the-overthinking-brain",
  ],
  "cultural-dimensions-theory": [
    "why-two-people-with-the-same-mbti-type-can-be-completely-different",
    "manufactured-consensus-and-social-pressure",
    "impression-management-and-social-camouflage",
  ],
  "typology-for-beginners": [
    "mbti-vs-big-five-whats-the-difference",
    "why-your-mbti-type-isnt-your-personality",
    "cognitive-function-stacks",
  ],
  "is-mbti-scientifically-valid": [
    "mbti-vs-big-five-whats-the-difference",
    "common-mbti-typing-mistakes",
    "can-your-mbti-type-change",
  ],
  "intj-vs-infj": ["infj-vs-infp", "cognitive-function-stacks", "common-mbti-typing-mistakes"],
  "enfp-vs-infp": ["infj-vs-infp", "introversion-vs-social-anxiety", "common-mbti-typing-mistakes"],
  "common-mbti-typing-mistakes": [
    "is-mbti-scientifically-valid",
    "can-your-mbti-type-change",
    "why-your-mbti-type-isnt-your-personality",
  ],
  "famous-historical-figures-mbti-types": [
    "typology-for-beginners",
    "carl-jung-theories-explained",
    "common-mbti-typing-mistakes",
  ],
  "sigmund-freud-theories-explained": [
    "carl-jung-theories-explained",
    "defense-mechanisms-examples",
    "psychodynamic-therapy",
  ],
  "carl-jung-theories-explained": [
    "sigmund-freud-theories-explained",
    "jungian-therapy",
    "typology-for-beginners",
  ],
  "defense-mechanisms-examples": [
    "sigmund-freud-theories-explained",
    "schema-therapy",
    "elinor-greenberg-personality-adaptations",
  ],
  "why-avoidant-people-pull-away-when-they-care": [
    "why-someone-can-love-you-and-still-push-you-away",
    "avoidance-vs-healthy-independence",
    "secure-attachment-vs-emotional-detachment",
  ],
  "the-pursuer-distancer-cycle-explained": [
    "why-anxious-and-avoidant-people-become-addicted-to-each-other",
    "what-actually-happens-during-an-attachment-trigger",
    "karpman-drama-triangle",
  ],
  "why-anxious-and-avoidant-people-become-addicted-to-each-other": [
    "the-pursuer-distancer-cycle-explained",
    "why-intermittent-reinforcement-makes-relationships-feel-addictive",
    "love-bombing-trauma-bonding-toxic-relationships",
  ],
  "what-actually-happens-during-an-attachment-trigger": [
    "why-some-people-need-reassurance-constantly",
    "the-pursuer-distancer-cycle-explained",
    "disorganized-fearful-avoidant-attachment",
  ],
  "why-someone-can-love-you-and-still-push-you-away": [
    "why-avoidant-people-pull-away-when-they-care",
    "disorganized-fearful-avoidant-attachment",
    "secure-attachment-vs-emotional-detachment",
  ],
  "why-some-people-need-reassurance-constantly": [
    "what-actually-happens-during-an-attachment-trigger",
    "the-psychology-of-people-pleasing",
    "codependency-vs-anxious-attachment",
  ],
  "avoidance-vs-healthy-independence": [
    "secure-attachment-vs-emotional-detachment",
    "why-avoidant-people-pull-away-when-they-care",
    "the-two-dimensions-of-attachment",
  ],
  "why-intermittent-reinforcement-makes-relationships-feel-addictive": [
    "why-anxious-and-avoidant-people-become-addicted-to-each-other",
    "love-bombing-trauma-bonding-toxic-relationships",
    "what-actually-happens-during-an-attachment-trigger",
  ],
  "the-psychology-of-people-pleasing": [
    "codependency-vs-anxious-attachment",
    "why-some-people-need-reassurance-constantly",
    "karpman-drama-triangle",
  ],
  "personality-traits-vs-personality-disorders": [
    "what-the-big-five-actually-measures",
    "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
    "defense-mechanisms-examples",
  ],
  "the-two-dimensions-of-attachment": [
    "disorganized-fearful-avoidant-attachment",
    "secure-attachment-vs-emotional-detachment",
    "avoidance-vs-healthy-independence",
  ],
  "disorganized-fearful-avoidant-attachment": [
    "the-two-dimensions-of-attachment",
    "why-someone-can-love-you-and-still-push-you-away",
    "what-actually-happens-during-an-attachment-trigger",
  ],
  "karpman-drama-triangle": [
    "codependency-vs-anxious-attachment",
    "the-psychology-of-people-pleasing",
    "karpman-drama-triangle-vs-object-relations",
  ],
  "codependency-vs-anxious-attachment": [
    "the-psychology-of-people-pleasing",
    "karpman-drama-triangle",
    "why-some-people-need-reassurance-constantly",
  ],
  "love-bombing-trauma-bonding-toxic-relationships": [
    "why-intermittent-reinforcement-makes-relationships-feel-addictive",
    "why-anxious-and-avoidant-people-become-addicted-to-each-other",
    "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
  ],
  "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder": [
    "personality-traits-vs-personality-disorders",
    "love-bombing-trauma-bonding-toxic-relationships",
    "defense-mechanisms-examples",
  ],
};

const personalityAssessmentCallouts: Record<
  string,
  { marker: string; title: string; description: string; links: { href: string; label: string }[] }
> = {
  "why-your-mbti-type-isnt-your-personality": {
    marker: "[[personality-identity-assessment-cta]]",
    title: "Explore the layers beyond your type",
    description:
      "Compare five continuous personality traits with eight independently scored cognitive preferences. Neither assessment defines your identity.",
    links: [
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
      {
        href: "/tests/cognitive-functions",
        label: "Explore the free Cognitive Functions reflection",
      },
    ],
  },
  "can-personality-really-change": {
    marker: "[[personality-change-assessment-cta]]",
    title: "Explore your current trait tendencies",
    description:
      "Use the Big Five to reflect on your current patterns. Revisit the same dimensions over time rather than treating a single result as a verdict.",
    links: [{ href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" }],
  },
  "what-the-big-five-actually-measures": {
    marker: "[[big-five-foundation-assessment-cta]]",
    title: "Explore your five personality dimensions",
    description:
      "Our free 20-item Mini-IPIP provides five descriptive trait scores to help you reflect on your usual tendencies, without assigning a fixed personality type.",
    links: [{ href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" }],
  },
  "introversion-vs-social-anxiety": {
    marker: "[[introversion-assessment-cta]]",
    title: "Explore temperament and evaluation fear separately",
    description:
      "Reflect on your usual Extraversion tendencies with the Big Five. For clinical context about persistent evaluation fear, explore the separate social anxiety guide.",
    links: [
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
      {
        href: "/anxiety-disorders/social-anxiety-disorder",
        label: "Read the Social Anxiety Disorder guide",
      },
    ],
  },
  "why-some-people-overanalyze-everything": {
    marker: "[[overanalysis-assessment-cta]]",
    title: "Explore your relationship with uncertainty",
    description:
      "Reflect on your responses to ambiguity with the Intolerance of Uncertainty assessment. The anxiety guide provides additional clinical context; neither resource replaces individualized care.",
    links: [
      {
        href: "/tests/intolerance-of-uncertainty",
        label: "Take the Intolerance of Uncertainty assessment",
      },
      {
        href: "/anxiety-disorders/generalized-anxiety-disorder",
        label: "Read the Generalized Anxiety Disorder guide",
      },
    ],
  },
  "openness-neuroticism-and-the-overthinking-brain": {
    marker: "[[openness-neuroticism-assessment-cta]]",
    title: "Explore your Openness and Neuroticism scores",
    description:
      "The free Big Five assessment describes five continuous personality tendencies. Use the two scores as separate points for reflection rather than as a measure of overthinking.",
    links: [{ href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" }],
  },
  "secure-attachment-vs-emotional-detachment": {
    marker: "[[security-detachment-assessment-cta]]",
    title: "Explore your patterns of emotional connection",
    description:
      "Reflect on your usual responses to closeness, support, and uncertainty. An attachment result is not a measure of emotional numbness or a clinical diagnosis.",
    links: [
      { href: "/tests/attachment-style", label: "Take the free Attachment Style assessment" },
    ],
  },
  "why-some-people-have-extremely-strong-inner-worlds": {
    marker: "[[inner-world-assessment-cta]]",
    title: "Explore the traits and meanings behind your inner world",
    description:
      "Reflect on broad personality traits and symbolic associations. These tools cannot measure the cause of a vivid imagination or diagnose dissociation.",
    links: [
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
      {
        href: "/tests/symbolic-metaphor",
        label: "Explore Symbolic Metaphor & Archetypal Projection",
      },
      { href: "/tests/psychological-flexibility", label: "Explore Psychological Flexibility" },
      { href: "/tests/perceptual-inkblot", label: "Explore the Perceptual Inkblot reflection" },
    ],
  },
  "why-two-people-with-the-same-mbti-type-can-be-completely-different": {
    marker: "[[within-type-assessment-cta]]",
    title: "Compare preferences with continuous personality traits",
    description:
      "Five broad trait scores and eight independently scored cognitive preferences provide separate points for reflection. Neither determines the behavior of someone with your type.",
    links: [
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
      {
        href: "/tests/cognitive-functions",
        label: "Explore the free Cognitive Functions reflection",
      },
    ],
  },
  "the-orchid-hypothesis-sensitivity-as-temperament": {
    marker: "[[environmental-sensitivity-assessment-cta]]",
    title: "Explore sensitivity and personality traits separately",
    description:
      "Reflect on reported sensory sensitivity and five broad personality traits. Neither tool identifies a biological sensitivity type or predicts your response to an environment.",
    links: [
      {
        href: "/tests/highly-sensitive-person",
        label: "Take the free High Sensitivity assessment",
      },
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
    ],
  },
  "cultural-dimensions-theory": {
    marker: "[[cultural-dimensions-assessment-cta]]",
    title: "Explore cultural context and individual differences",
    description:
      "Reflect on individual personality traits separately from shared social norms. The social mechanics guide explores how context shapes behavior; neither resource measures national culture.",
    links: [
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
      {
        href: "/guides/social-mechanics-and-influence",
        label: "Explore the Social Mechanics & Influence guide",
      },
    ],
  },
  "typology-for-beginners": {
    marker: "[[typology-beginner-assessment-cta]]",
    title: "Explore personality preferences at your own pace",
    description:
      "Compare ordinary preference patterns with five continuous trait scores. Use these educational resources as starting points rather than fixed identities.",
    links: [
      { href: "/mbti", label: "Explore all 16 MBTI personality types" },
      { href: "/tests/mbti", label: "Try the free personality type assessment" },
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
    ],
  },
  "is-mbti-scientifically-valid": {
    marker: "[[mbti-validity-assessment-cta]]",
    title: "Compare type vocabulary with continuous traits",
    description:
      "Explore five continuous personality dimensions rather than relying exclusively on a four-letter classification. Neither assessment is a clinical diagnosis.",
    links: [
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
      { href: "/mbti", label: "Explore all 16 MBTI personality types" },
    ],
  },
  "intj-vs-infj": {
    marker: "[[intj-infj-assessment-cta]]",
    title: "Compare the proposed preferences, not stereotypes",
    description:
      "Explore eight independently scored cognitive preferences and the sixteen type descriptions. Neither tells you which theoretical stack you must have.",
    links: [
      {
        href: "/tests/cognitive-functions",
        label: "Explore the free Cognitive Functions reflection",
      },
      { href: "/mbti", label: "Explore all 16 MBTI personality types" },
    ],
  },
  "enfp-vs-infp": {
    marker: "[[enfp-infp-assessment-cta]]",
    title: "Explore cognitive preferences and type descriptions",
    description:
      "Reflect on the eight proposed cognitive preferences without treating a social-energy score or four-letter label as a fixed identity.",
    links: [
      {
        href: "/tests/cognitive-functions",
        label: "Explore the free Cognitive Functions reflection",
      },
      { href: "/mbti", label: "Explore all 16 MBTI personality types" },
    ],
  },
  "common-mbti-typing-mistakes": {
    marker: "[[typing-mistakes-assessment-cta]]",
    title: "Compare your preferences with continuous traits",
    description:
      "Compare eight independently scored cognitive preferences with five continuous personality traits to explore what a four-letter result might leave out.",
    links: [
      {
        href: "/tests/cognitive-functions",
        label: "Explore the free Cognitive Functions reflection",
      },
      { href: "/tests/big-five", label: "Take the free Big Five (OCEAN) assessment" },
    ],
  },
  "famous-historical-figures-mbti-types": {
    marker: "[[historical-typing-guide-cta]]",
    title: "Explore the type descriptions in their own context",
    description:
      "Use the sixteen type profiles as educational descriptions of proposed preferences rather than verified labels for historical or contemporary individuals.",
    links: [{ href: "/mbti", label: "Explore all 16 MBTI personality types" }],
  },
  "sigmund-freud-theories-explained": {
    marker: "[[freudian-foundations-assessment-cta]]",
    title: "Explore the foundations of psychodynamic theory",
    description:
      "Trace how psychoanalytic ideas developed into contemporary theories of the self and relationships. These frameworks offer context, not a diagnosis.",
    links: [
      {
        href: "/guides/personality-development",
        label: "Explore Personality Development & Psychodynamic Theory",
      },
      { href: "/tests/defense-mechanisms", label: "Explore the Defense Mechanisms assessment" },
    ],
  },
  "carl-jung-theories-explained": {
    marker: "[[jungian-foundations-assessment-cta]]",
    title: "Explore symbolic archetypes and cognitive preferences",
    description:
      "Reflect on symbolic personality descriptions and independently scored cognitive preferences without treating either framework as an empirical measure of Jung’s theory.",
    links: [
      { href: "/archetype", label: "Explore the Cosmic Dossier Personality Archetypes" },
      {
        href: "/tests/cognitive-functions",
        label: "Explore the free Cognitive Functions reflection",
      },
    ],
  },
  "defense-mechanisms-examples": {
    marker: "[[defense-mechanisms-assessment-cta]]",
    title: "Explore your own protective patterns",
    description:
      "Reflect on possible defensive tendencies through the assessment and learn more about the developmental theories behind them. Neither resource establishes a diagnosis.",
    links: [
      { href: "/tests/defense-mechanisms", label: "Explore the Defense Mechanisms assessment" },
      {
        href: "/guides/personality-development",
        label: "Explore Personality Development & Psychodynamic Theory",
      },
    ],
  },
};

const relatedSlugs: Record<string, string[]> = {
  "pareidolia-why-we-see-faces": [
    "what-actually-happens-during-an-attachment-trigger",
    "why-some-people-have-extremely-strong-inner-worlds",
  ],
  "limerence-vs-love-psychology": [
    "the-two-dimensions-of-attachment",
    "disorganized-fearful-avoidant-attachment",
    "why-anxious-and-avoidant-people-become-addicted-to-each-other",
  ],
  "psychology-of-anthropomorphism-attachment-ai": [
    "pareidolia-why-we-see-faces",
    "limerence-vs-love-psychology",
    "secure-attachment-vs-emotional-detachment",
    "avoidance-vs-healthy-independence",
    "emotional-intelligence-what-it-is-and-isnt",
  ],
  "why-some-people-have-extremely-strong-inner-worlds": [
    "introversion-vs-social-anxiety",
    "the-orchid-hypothesis-sensitivity-as-temperament",
    "what-high-sensitivity-actually-is",
  ],
  "introversion-vs-social-anxiety": [
    "mbti-vs-big-five-whats-the-difference",
    "why-some-people-overanalyze-everything",
    "what-high-sensitivity-actually-is",
  ],
  "why-some-people-overanalyze-everything": [
    "why-some-people-need-reassurance-constantly",
    "what-actually-happens-during-an-attachment-trigger",
    "introversion-vs-social-anxiety",
  ],
  "openness-neuroticism-and-the-overthinking-brain": [
    "can-personality-really-change",
    "introversion-vs-social-anxiety",
    "what-hexaco-adds-to-the-big-five",
  ],
  "why-your-mbti-type-isnt-your-personality": [
    "why-two-people-with-the-same-mbti-type-can-be-completely-different",
    "is-mbti-scientifically-valid",
    "cognitive-function-stacks",
    "common-mbti-typing-mistakes",
  ],
  "can-personality-really-change": [
    "can-your-mbti-type-change",
    "personality-traits-vs-personality-disorders",
    "mbti-vs-big-five-whats-the-difference",
  ],
  "what-the-big-five-actually-measures": [
    "mbti-vs-big-five-whats-the-difference",
    "openness-neuroticism-and-the-overthinking-brain",
    "why-your-mbti-type-isnt-your-personality",
  ],
  "mbti-vs-big-five-whats-the-difference": [
    "cognitive-function-stacks",
    "is-mbti-scientifically-valid",
    "why-two-people-with-the-same-mbti-type-can-be-completely-different",
    "typology-for-beginners",
  ],
  "the-architecture-of-covert-persuasion": [
    "strategic-reciprocity-and-engineered-obligation",
    "manufactured-consensus-and-social-pressure",
    "psychological-reactance-and-autonomy-threat",
    "cold-empathy-vs-hot-empathy",
    "dominance-vs-prestige-status-psychology",
    "impression-management-and-social-camouflage",
    "psychological-reactance",
    "understanding-the-dark-triad",
  ],
  "dominance-vs-prestige-status-psychology": [
    "strategic-reciprocity-and-engineered-obligation",
    "manufactured-consensus-and-social-pressure",
    "psychological-reactance-and-autonomy-threat",
    "cold-empathy-vs-hot-empathy",
    "the-architecture-of-covert-persuasion",
    "impression-management-and-social-camouflage",
    "psychological-reactance",
    "understanding-the-dark-triad",
  ],
  "impression-management-and-social-camouflage": [
    "strategic-reciprocity-and-engineered-obligation",
    "manufactured-consensus-and-social-pressure",
    "psychological-reactance-and-autonomy-threat",
    "cold-empathy-vs-hot-empathy",
    "the-architecture-of-covert-persuasion",
    "dominance-vs-prestige-status-psychology",
    "cognitive-function-stacks",
    "psychological-reactance",
    "understanding-the-dark-triad",
  ],
  "cold-empathy-vs-hot-empathy": [
    "strategic-reciprocity-and-engineered-obligation",
    "manufactured-consensus-and-social-pressure",
    "psychological-reactance-and-autonomy-threat",
    "the-architecture-of-covert-persuasion",
    "dominance-vs-prestige-status-psychology",
    "impression-management-and-social-camouflage",
    "psychological-reactance",
    "understanding-the-dark-triad",
  ],
  "psychological-reactance-and-autonomy-threat": [
    "strategic-reciprocity-and-engineered-obligation",
    "manufactured-consensus-and-social-pressure",
    "psychological-reactance",
    "the-architecture-of-covert-persuasion",
    "dominance-vs-prestige-status-psychology",
    "impression-management-and-social-camouflage",
    "cold-empathy-vs-hot-empathy",
  ],
  "manufactured-consensus-and-social-pressure": [
    "strategic-reciprocity-and-engineered-obligation",
    "the-architecture-of-covert-persuasion",
    "dominance-vs-prestige-status-psychology",
    "impression-management-and-social-camouflage",
    "cold-empathy-vs-hot-empathy",
    "psychological-reactance-and-autonomy-threat",
    "cultural-dimensions-theory",
  ],
  "strategic-reciprocity-and-engineered-obligation": [
    "the-architecture-of-covert-persuasion",
    "dominance-vs-prestige-status-psychology",
    "impression-management-and-social-camouflage",
    "cold-empathy-vs-hot-empathy",
    "psychological-reactance-and-autonomy-threat",
    "manufactured-consensus-and-social-pressure",
  ],
  "psychological-reactance": [
    "psychological-reactance-and-autonomy-threat",
    "cold-empathy-vs-hot-empathy",
    "the-architecture-of-covert-persuasion",
    "dominance-vs-prestige-status-psychology",
    "impression-management-and-social-camouflage",
  ],
  "understanding-the-dark-triad": [
    "cold-empathy-vs-hot-empathy",
    "the-architecture-of-covert-persuasion",
    "dominance-vs-prestige-status-psychology",
    "impression-management-and-social-camouflage",
  ],
  "schema-therapy": ["internal-family-systems-ifs-therapy", "gestalt-therapy"],
  "internal-family-systems-ifs-therapy": ["schema-therapy"],
  "gestalt-therapy": ["schema-therapy"],
  "why-two-people-with-the-same-mbti-type-can-be-completely-different": [
    "is-mbti-scientifically-valid",
    "can-your-mbti-type-change",
    "common-mbti-typing-mistakes",
  ],
  "avoidance-vs-healthy-independence": [
    "secure-attachment-vs-emotional-detachment",
    "the-two-dimensions-of-attachment",
    "disorganized-fearful-avoidant-attachment",
  ],
  "secure-attachment-vs-emotional-detachment": [
    "why-avoidant-people-pull-away-when-they-care",
    "the-two-dimensions-of-attachment",
    "why-someone-can-love-you-and-still-push-you-away",
  ],
  "the-orchid-hypothesis-sensitivity-as-temperament": [
    "what-the-big-five-actually-measures",
    "emotional-intelligence-what-it-is-and-isnt",
    "what-resilience-really-means",
  ],
  "is-mbti-scientifically-valid": [
    "why-your-mbti-type-isnt-your-personality",
    "what-the-big-five-actually-measures",
    "cognitive-functions-explained",
  ],
  "infj-vs-infp": [
    "intj-vs-infj",
    "enfp-vs-infp",
    "cognitive-functions-explained",
    "common-mbti-typing-mistakes",
  ],
  "intj-vs-infj": [
    "cognitive-functions-explained",
    "is-mbti-scientifically-valid",
    "why-two-people-with-the-same-mbti-type-can-be-completely-different",
  ],
  "enfp-vs-infp": [
    "cognitive-function-stacks",
    "can-your-mbti-type-change",
    "cognitive-functions-explained",
  ],
  "cognitive-functions-explained": [
    "typology-for-beginners",
    "carl-jung-theories-explained",
    "is-mbti-scientifically-valid",
    "infj-vs-infp",
  ],
  "common-mbti-typing-mistakes": [
    "infj-vs-infp",
    "cognitive-function-stacks",
    "why-two-people-with-the-same-mbti-type-can-be-completely-different",
  ],
  "cognitive-function-stacks": [
    "impression-management-and-social-camouflage",
    "is-mbti-scientifically-valid",
    "common-mbti-typing-mistakes",
    "typology-for-beginners",
    "why-two-people-with-the-same-mbti-type-can-be-completely-different",
  ],
  "can-your-mbti-type-change": [
    "cognitive-function-stacks",
    "is-mbti-scientifically-valid",
    "common-mbti-typing-mistakes",
    "typology-for-beginners",
    "why-two-people-with-the-same-mbti-type-can-be-completely-different",
  ],
  "famous-historical-figures-mbti-types": [
    "is-mbti-scientifically-valid",
    "why-your-mbti-type-isnt-your-personality",
    "cognitive-functions-explained",
  ],
  "cultural-dimensions-theory": ["what-the-big-five-actually-measures", "typology-for-beginners"],
  "disorganized-fearful-avoidant-attachment": [
    "codependency-vs-anxious-attachment",
    "love-bombing-trauma-bonding-toxic-relationships",
  ],
  "typology-for-beginners": [
    "is-mbti-scientifically-valid",
    "cognitive-functions-explained",
    "carl-jung-theories-explained",
  ],
  "sigmund-freud-theories-explained": [
    "kernberg-levels-of-personality-organization",
    "masterson-developmental-self-object-relations",
    "personality-development-psychodynamic-theory",
  ],
  "carl-jung-theories-explained": [
    "why-some-people-have-extremely-strong-inner-worlds",
    "cognitive-functions-explained",
    "cognitive-function-stacks",
  ],
  "karpman-drama-triangle": ["codependency-vs-anxious-attachment"],
  "codependency-vs-anxious-attachment": [
    "karpman-drama-triangle",
    "disorganized-fearful-avoidant-attachment",
  ],
  "love-bombing-trauma-bonding-toxic-relationships": [
    "codependency-vs-anxious-attachment",
    "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
  ],
  "defense-mechanisms-examples": [
    "secure-attachment-vs-emotional-detachment",
    "kernberg-levels-of-personality-organization",
    "personality-development-psychodynamic-theory",
  ],
  "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder": [
    "understanding-the-dark-triad",
    "love-bombing-trauma-bonding-toxic-relationships",
  ],
  "what-hexaco-adds-to-the-big-five": [
    "what-the-big-five-actually-measures",
    "understanding-the-dark-triad",
  ],
  "the-five-love-languages": [
    "the-two-dimensions-of-attachment",
    "avoidance-vs-healthy-independence",
  ],
  "emotional-intelligence-what-it-is-and-isnt": [
    "the-orchid-hypothesis-sensitivity-as-temperament",
    "what-the-big-five-actually-measures",
  ],
  "what-resilience-really-means": [
    "the-two-dimensions-of-attachment",
    "the-orchid-hypothesis-sensitivity-as-temperament",
  ],
};

function articleFaq(content: string[]) {
  const start = content.indexOf("## Frequently Asked Questions");
  if (start === -1) return [];
  const questions: {
    "@type": "Question";
    name: string;
    acceptedAnswer: { "@type": "Answer"; text: string };
  }[] = [];
  for (let i = start + 1; i < content.length; i++) {
    const heading = content[i];
    if (heading === undefined || heading.startsWith("## ")) break;
    if (!heading.startsWith("### ")) continue;
    const answers: string[] = [];
    while (i + 1 < content.length) {
      const next = content[i + 1];
      if (next === undefined || next.startsWith("#")) break;
      answers.push(next);
      i++;
    }
    if (answers.length) {
      questions.push({
        "@type": "Question",
        name: heading.slice(4),
        acceptedAnswer: {
          "@type": "Answer",
          text: answers.join(" ").replace(/\[([^\]]+)\]\(\/[^)]+\)/g, "$1"),
        },
      });
    }
  }
  return questions;
}

export const Route = createFileRoute("/articles/$slug")({
  loader: ({ params }) => {
    const article = articleBySlug(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Dossier File not found — Cosmic Dossier" }] };
    }
    const canonical = `https://www.cosmicdossier.com/articles/${loaderData.slug}`;
    const compactTitle = compactArticleTitles[loaderData.slug];
    const searchTitle = compactTitle
      ? `${compactTitle} | Cosmic Dossier`
      : loaderData.category === therapyCategory
        ? (loaderData.seoTitle ?? loaderData.title)
        : `${loaderData.seoTitle ?? loaderData.title} | Cosmic Dossier`;
    const structuredArticle = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: loaderData.title,
      description: loaderData.excerpt,
      mainEntityOfPage: canonical,
      author: { "@type": "Organization", name: "Cosmic Dossier" },
      publisher: { "@type": "Organization", name: "Cosmic Dossier" },
      ...(loaderData.category === therapyCategory
        ? {
            datePublished: therapyDate,
            dateModified: therapyDate,
            author: { "@type": "Organization", name: "Cosmic Dossier Editorial Team" },
          }
        : {}),
      ...(depthGuideSlugs.has(loaderData.slug) ? { datePublished: loaderData.dateModified } : {}),
      ...(loaderData.datePublished ? { datePublished: loaderData.datePublished } : {}),
      ...(loaderData.category === PSYCHOLOGICAL_PHENOMENA_CATEGORY
        ? { articleSection: loaderData.category }
        : {}),
      ...(loaderData.dateModified ? { dateModified: loaderData.dateModified } : {}),
    };
    const faq = articleFaq(loaderData.content);
    const categoryGuidePath =
      loaderData.category === SOCIAL_MECHANICS_CATEGORY
        ? "/guides/social-mechanics-and-influence"
        : loaderData.category === PSYCHOLOGICAL_PHENOMENA_CATEGORY
          ? "/guides/psychological-phenomena"
          : null;
    const categoryBreadcrumb = categoryGuidePath
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.cosmicdossier.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Articles",
              item: "https://www.cosmicdossier.com/articles",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: loaderData.category,
              item: "https://www.cosmicdossier.com" + categoryGuidePath,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: loaderData.title,
              item: canonical,
            },
          ],
        }
      : null;
    return {
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(structuredArticle).replace(/</g, "\\u003c"),
        },
        ...(categoryBreadcrumb
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify(categoryBreadcrumb).replace(/</g, "\\u003c"),
              },
            ]
          : []),
        ...(faq.length
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faq,
                }).replace(/</g, "\\u003c"),
              },
            ]
          : []),
      ],
      meta: [
        loaderData.slug === "understanding-the-dark-triad"
          ? { title: "The Dark Triad: Traits & Research | Cosmic Dossier" }
          : { title: searchTitle },
        {
          name: "description",
          content:
            loaderData.slug === "understanding-the-dark-triad"
              ? "Understand Machiavellianism, narcissism and psychopathy, the research behind the Dark Triad, and how to interpret screening scores without diagnosis or stigma."
              : loaderData.excerpt.slice(0, 155),
        },
        {
          property: "og:title",
          content:
            loaderData.slug === "understanding-the-dark-triad"
              ? "The Dark Triad: Traits & Research | Cosmic Dossier"
              : searchTitle,
        },
        {
          property: "og:description",
          content:
            loaderData.slug === "understanding-the-dark-triad"
              ? "Understand Machiavellianism, narcissism and psychopathy, the research behind the Dark Triad, and how to interpret screening scores without diagnosis or stigma."
              : loaderData.excerpt,
        },
        { property: "og:type", content: "article" },
        ...(loaderData.datePublished
          ? [{ property: "article:published_time", content: loaderData.datePublished }]
          : []),
        ...(loaderData.datePublished && loaderData.dateModified
          ? [{ property: "article:modified_time", content: loaderData.dateModified }]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  const illustration = articleIllustrations[article.slug];
  const portrait = (portraits as Record<string, { file: string; caption: string; alt: string }>)[
    article.slug
  ];
  const therapyPhotos = therapyPortraits[article.slug];
  const isTherapy = article.category === therapyCategory;
  const agencyInventory = TESTS.find((test) => test.slug === "locus-of-control-agency");
  const relatedDisorders = PERSONALITY_DISORDERS.filter((pd) =>
    (therapyDisorderLinks[pd.slug] ?? []).includes(article.slug),
  );
  const currentIndex = allArticles.findIndex((item) => item.slug === article.slug);
  const candidates = allArticles.filter((item) => item.slug !== article.slug);
  const isPersonalityArticle = personalityCategories.has(article.category);
  const contextualCandidates = [
    ...new Set([...(relatedSlugs[article.slug] ?? []), ...depthGuideRelatedSlugs(article.slug)]),
  ]
    .map((slug) => candidates.find((item) => item.slug === slug))
    .filter((item) => item !== undefined);
  const preferredMoreFiles = moreFileSlugs[article.slug]
    ?.map((slug) => candidates.find((item) => item.slug === slug))
    .filter((item) => item !== undefined);

  // Prefer article-specific matches, then the current topic category, then the broader
  // personality cluster. The registry's first entries are not a relevance ranking.
  const related = Array.from(
    new Map(
      [
        ...(preferredMoreFiles ??
          (isPersonalityArticle
            ? contextualCandidates.filter((item) => personalityCategories.has(item.category))
            : [])),
        ...candidates.filter((item) => item.category === article.category),
        ...(isPersonalityArticle
          ? candidates.filter((item) => personalityCategories.has(item.category))
          : []),
        ...candidates,
      ].map((item) => [item.slug, item]),
    ).values(),
  ).slice(0, 3);
  const moreFileSet = new Set(related.map((item) => item.slug));
  const contextualRelated = contextualCandidates.filter((item) => !moreFileSet.has(item.slug));
  const personalityAssessmentCallout = personalityAssessmentCallouts[article.slug];

  return (
    <main className="relative min-h-screen">
      <StarField count={35} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <Link to="/articles" className="text-xs text-muted-foreground hover:text-primary">
          ← All Dossier Files
        </Link>
        {article.category === SOCIAL_MECHANICS_CATEGORY && (
          <a
            href="/guides/social-mechanics-and-influence"
            className="ml-4 text-xs text-primary underline"
          >
            Social Mechanics &amp; Influence
          </a>
        )}

        {article.category === PSYCHOLOGICAL_PHENOMENA_CATEGORY && (
          <a href="/guides/psychological-phenomena" className="ml-4 text-xs text-primary underline">
            Psychological Phenomena
          </a>
        )}

        <header className="mt-10">
          <p className="tracking-cosmic text-xs text-primary/80">
            DOSSIER #{String(currentIndex + 1).padStart(2, "0")} · {article.category}
          </p>
          <SectionTitle as="h1">{article.title}</SectionTitle>
          <p className="mt-5 text-lg leading-relaxed text-foreground/75">{article.excerpt}</p>
          <p className="mt-4 text-xs text-muted-foreground">
            {article.readTime} ·{" "}
            {isTherapy ? "Cosmic Dossier Editorial Team" : "Cosmic Dossier Editorial"}
            {(article.dateModified ?? (isTherapy ? therapyDate : undefined)) && (
              <>
                {" "}
                · Updated{" "}
                <time dateTime={article.dateModified ?? therapyDate}>
                  {new Intl.DateTimeFormat("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  }).format(new Date((article.dateModified ?? therapyDate) + "T00:00:00Z"))}
                </time>
              </>
            )}
          </p>
          {clinicalContrasts[article.slug] && (
            <div className="panel mt-8 space-y-3 p-5 text-sm leading-relaxed text-muted-foreground">
              {(clinicalContrasts[article.slug] ?? []).map(([slug, before, after]) => {
                const pd = PERSONALITY_DISORDERS.find((item) => item.slug === slug);
                return pd ? (
                  <p key={slug}>
                    {before}{" "}
                    <Link
                      to="/personality-disorders/$slug"
                      params={{ slug }}
                      className="text-primary underline"
                    >
                      {pd.name}
                    </Link>
                    , {after}
                  </p>
                ) : null;
              })}
              <p>
                These distinctions are educational, not a basis for diagnosing yourself or another
                person.
              </p>
            </div>
          )}
        </header>

        {isTherapy && (
          <aside className="panel mt-6 p-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              This article is educational and is not a diagnosis or a substitute for care from a
              licensed mental health professional. If you are in crisis in the US, call or text 988.
            </p>
            {article.slug === "schema-therapy" && (
              <p className="mt-2">
                In the US, you can also text HOME to 741741 through{" "}
                <a href="https://www.crisistextline.org/" className="text-primary underline">
                  Crisis Text Line
                </a>
                . Call 911 for immediate danger or a medical emergency.
              </p>
            )}
            <p className="mt-2">
              Sample sessions are fictional composites for teaching, not real clients.
            </p>
            <a className="mt-3 inline-block text-primary" href="/therapy">
              ← All therapy guides
            </a>
          </aside>
        )}

        {article.slug === "understanding-the-dark-triad" && (
          <section className="panel mt-6 border-primary/40 p-6 sm:p-8">
            <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
            <h2 className="mt-2 font-display text-2xl text-gold">
              Explore strategic social patterns
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              The free Machiavellian Strategy &amp; Social Chess Inventory explores cynical
              worldview, strategic calculation, emotional detachment and impression or alliance
              management through 24 original statements. This educational reflection is unvalidated
              and complements, rather than replaces, the Dark Triad inventory.
            </p>
            <GoldLink to="/tests/machiavellian-strategy" className="mt-5 inline-flex">
              Take the 24-item assessment →
            </GoldLink>
          </section>
        )}

        {article.slug === "schema-therapy" && (
          <section className="panel mt-6 border-primary/40 p-6 sm:p-8">
            <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
            <h2 className="mt-2 font-display text-2xl text-gold">Explore your schema patterns</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Our free, original 90-item Early Maladaptive Schemas assessment explores 18 patterns
              across the five classic domains. It is an educational reflection, not the clinical
              Young Schema Questionnaire, a diagnostic tool, or evidence of a particular childhood
              event.
            </p>
            <GoldLink to="/tests/maladaptive-schemas" className="mt-5 inline-flex">
              Take the 90-item assessment →
            </GoldLink>
            <p className="mt-3 text-sm text-muted-foreground">
              For a separate reflection on shifting emotional states and coping responses, explore
              the{" "}
              <a href="/tests/schema-modes" className="text-primary underline">
                36-item Schema Modes Inventory
              </a>
              .
            </p>
            <p className="mt-3 text-sm">
              <Link to="/tests" className="text-primary underline">
                Browse all assessments
              </Link>
            </p>
          </section>
        )}

        {depthGuideAssessments[article.slug] && (
          <section className="panel mt-6 border-primary/40 p-6 sm:p-8">
            <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
            <h2 className="mt-2 font-display text-2xl text-gold">
              Explore your relationship patterns
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              These educational assessments are starting points for reflection, not clinical tools
              for diagnosing personality disorders, measuring mentalizing, or identifying
              unconscious object relations.
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {depthGuideAssessments[article.slug]?.map((slug) => {
                const test = TESTS.find((item) => item.slug === slug);
                return test ? (
                  <li key={slug}>
                    <Link
                      to="/tests/$slug"
                      params={{ slug }}
                      search={{ r: undefined, person: undefined }}
                      className="text-primary underline"
                    >
                      {test.name} →
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
            <Link to="/tests" className="mt-4 inline-block text-sm text-primary underline">
              Browse all assessments
            </Link>
          </section>
        )}

        {therapyPhotos && (
          <section
            aria-label="Therapy pioneer portraits"
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            {therapyPhotos.map((photo) => (
              <figure
                key={photo.file}
                className={
                  therapyPhotos.length === 1 &&
                  (imageDimensions[photo.file]?.width ?? 0) >
                    (imageDimensions[photo.file]?.height ?? 0)
                    ? "panel min-w-0 p-4 sm:col-span-2"
                    : "panel min-w-0 p-4"
                }
              >
                <img
                  src={
                    photo.editorial || photo.file.endsWith("-editorial.webp") || photo.source
                      ? `/${photo.file}`
                      : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(photo.file)}?width=640`
                  }
                  alt={photo.alt}
                  {...imageDimensions[photo.file]}
                  className={
                    therapyPhotos.length === 1 &&
                    (imageDimensions[photo.file]?.width ?? 0) >
                      (imageDimensions[photo.file]?.height ?? 0)
                      ? "mx-auto w-full rounded object-contain"
                      : "mx-auto max-h-80 w-full rounded object-contain"
                  }
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className="mt-3 text-center text-xs text-muted-foreground">
                  {photo.editorial || photo.file.endsWith("-editorial.webp") ? (
                    <span>{photo.caption}</span>
                  ) : (
                    <a
                      href={
                        photo.source ??
                        `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      {photo.caption}
                    </a>
                  )}
                  {photo.note && <p className="mt-2">{photo.note}</p>}
                </figcaption>
              </figure>
            ))}
          </section>
        )}
        {portrait && (
          <figure className="panel mx-auto mt-8 max-w-sm p-4">
            <img
              src={
                portrait.file.endsWith("-editorial.webp")
                  ? `/${portrait.file}`
                  : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(portrait.file)}?width=640`
              }
              alt={portrait.alt}
              {...imageDimensions[portrait.file]}
              className="mx-auto max-h-96 w-full rounded object-contain"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <figcaption className="mt-3 text-center text-xs text-muted-foreground">
              {portrait.file.endsWith("-editorial.webp") ? (
                <span>{portrait.caption}</span>
              ) : (
                <a
                  href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(portrait.file)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {portrait.caption}
                </a>
              )}
              {article.slug === "kernberg-levels-of-personality-organization" &&
                !portrait.file.endsWith("-editorial.webp") && (
                  <>
                    {" · "}
                    <a
                      href="https://creativecommons.org/licenses/by/4.0/"
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      License (CC BY 4.0)
                    </a>
                    {" · Resized for display"}
                  </>
                )}
            </figcaption>
          </figure>
        )}

        <div className="panel mt-10 p-6 sm:p-9">
          <div className="space-y-6 text-[0.98rem] leading-8 text-foreground/90">
            {illustration && <ArticleFigure illustration={illustration} />}
            {article.content.map((paragraph, index) => {
              if (
                personalityAssessmentCallout &&
                paragraph === personalityAssessmentCallout.marker
              ) {
                return (
                  <aside key={index} className="panel p-5 text-sm leading-relaxed">
                    <p className="font-medium text-gold">{personalityAssessmentCallout.title}</p>
                    <p className="mt-2 text-muted-foreground">
                      {personalityAssessmentCallout.description}
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      {personalityAssessmentCallout.links.map((link) => (
                        <a key={link.href} href={link.href} className="text-primary underline">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </aside>
                );
              }
              if (
                article.slug === "mbti-vs-big-five-whats-the-difference" &&
                paragraph === "[[mbti-big-five-assessment-cta]]"
              ) {
                return (
                  <aside key={index} className="panel p-5 text-sm leading-relaxed">
                    <p className="font-medium text-gold">
                      Explore your personality from both perspectives
                    </p>
                    <p className="mt-2 text-muted-foreground">
                      Compare five individual trait scores with the 16 type descriptions. Both are
                      educational starting points for self-reflection.
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      <a href="/tests/big-five" className="text-primary underline">
                        Take the free Big Five (OCEAN) assessment
                      </a>
                      <Link to="/mbti" className="text-primary underline">
                        Explore all 16 MBTI personality types
                      </Link>
                    </div>
                  </aside>
                );
              }
              if (
                article.category === "Astrology & Synastry" ||
                article.category === SOCIAL_MECHANICS_CATEGORY ||
                article.category === PSYCHOLOGICAL_PHENOMENA_CATEGORY ||
                depthGuideSlugs.has(article.slug) ||
                article.slug === "mbti-vs-big-five-whats-the-difference" ||
                // Dossiers #24 and #34 retain their existing prose rendering; share only the table path.
                (["disorganized-fearful-avoidant-attachment", "infj-vs-infp"].includes(
                  article.slug,
                ) &&
                  paragraph.startsWith("|")) ||
                personalityAssessmentCallout !== undefined
              ) {
                const inline = (value: string) =>
                  value
                    .split(/(\[[^\]]+\]\((?:\/(?!\/)|https:\/\/)[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g)
                    .map((part, i) => {
                      const match = /^\[([^\]]+)\]\(((?:\/(?!\/)|https:\/\/)[^)]+)\)$/.exec(part);
                      if (match) {
                        const external = match[2]?.startsWith("https://");
                        return (
                          <a
                            key={i}
                            href={match[2]}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noreferrer" : undefined}
                            className="text-primary underline"
                          >
                            {match[1]}
                          </a>
                        );
                      }
                      if (part.startsWith("**") && part.endsWith("**"))
                        return <strong key={i}>{part.slice(2, -2)}</strong>;
                      if (part.startsWith("*") && part.endsWith("*"))
                        return <em key={i}>{part.slice(1, -1)}</em>;
                      return part;
                    });
                if (paragraph.trim() === "---") return null;
                if (paragraph.startsWith("|")) {
                  const [headers, ...rows] = paragraph
                    .trim()
                    .split(/\n/)
                    .map((line) =>
                      line
                        .trim()
                        .split("|")
                        .slice(1, -1)
                        .map((cell) => cell.trim()),
                    )
                    .filter(
                      (row) => row.some(Boolean) && !row.every((cell) => /^:?-{3,}:?$/.test(cell)),
                    );
                  return (
                    <div
                      key={index}
                      className="overflow-x-auto"
                      role="region"
                      aria-label="Scrollable comparison table"
                      tabIndex={0}
                    >
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-primary/20">
                            {headers?.map((cell, i) => (
                              <th key={i} scope="col" className="px-2 py-2 text-gold">
                                {inline(cell)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map(([first, ...cells], rowIndex) => (
                            <tr key={rowIndex} className="border-b border-primary/10">
                              <th scope="row" className="px-2 py-2 font-medium">
                                {inline(first ?? "")}
                              </th>
                              {cells.map((cell, i) => (
                                <td key={i} className="px-2 py-2">
                                  {inline(cell)}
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
                      {paragraph
                        .split("\n")
                        .filter(Boolean)
                        .map((item, i) => (
                          <li key={i}>{inline(item.replace(/^- /, ""))}</li>
                        ))}
                    </ul>
                  );
                if (/^\d+\. /.test(paragraph))
                  return (
                    <ol key={index} className="list-decimal space-y-2 pl-6">
                      {paragraph
                        .split("\n")
                        .filter(Boolean)
                        .map((item, i) => (
                          <li key={i}>{inline(item.replace(/^\d+\. /, ""))}</li>
                        ))}
                    </ol>
                  );
                if (
                  paragraph.startsWith(
                    "This article is for educational and self-reflection purposes only.",
                  )
                )
                  return (
                    <aside key={index} className="rounded-lg border border-primary/30 p-5">
                      {inline(paragraph)}
                    </aside>
                  );
                if (!paragraph.startsWith("#")) return <p key={index}>{inline(paragraph)}</p>;
              }

              if (article.category === "Personality Development & Psychodynamic Theory") {
                const inline = (value: string) =>
                  value.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, i) => {
                    const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
                    return match ? (
                      <a key={i} href={match[2]} className="text-primary underline">
                        {match[1]}
                      </a>
                    ) : (
                      part
                    );
                  });
                if (paragraph.startsWith("|")) {
                  const [headers, ...rows] = paragraph
                    .trim()
                    .split(/\n|(?<=\|)\s+(?=\|)/)
                    .map((line) =>
                      line
                        .trim()
                        .split("|")
                        .slice(1, -1)
                        .map((cell) => cell.trim()),
                    )
                    .filter(
                      (row) => row.some(Boolean) && !row.every((cell) => /^:?-{3,}:?$/.test(cell)),
                    );
                  return (
                    <div key={index} className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-primary/20">
                            {headers?.map((cell) => (
                              <th key={cell} scope="col" className="px-2 py-2 text-gold">
                                {cell}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map(([first, ...cells]) => (
                            <tr key={first} className="border-b border-primary/10">
                              <th scope="row" className="px-2 py-2 font-medium">
                                {first}
                              </th>
                              {cells.map((cell, i) => (
                                <td key={i} className="px-2 py-2">
                                  {cell}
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
                        <li key={i}>{inline(item.slice(2))}</li>
                      ))}
                    </ul>
                  );
                if (paragraph.startsWith("This article is for educational purposes only."))
                  return (
                    <aside key={index} className="rounded-lg border border-primary/30 p-5">
                      {paragraph}
                    </aside>
                  );
                if (!paragraph.startsWith("#")) return <p key={index}>{inline(paragraph)}</p>;
              }

              if (
                article.slug === "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder" &&
                (paragraph.startsWith(
                  "You do not need a diagnosis to recognize harmful behavior",
                ) ||
                  paragraph.startsWith("This article is for educational purposes"))
              ) {
                return (
                  <aside key={index} className="rounded-lg border border-primary/30 p-5">
                    {paragraph}
                  </aside>
                );
              }
              if (
                article.slug === "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder" &&
                paragraph.startsWith("In the United States, the National Domestic Violence Hotline")
              ) {
                return (
                  <p key={index}>
                    {paragraph}{" "}
                    <a href="https://www.thehotline.org/" className="text-primary underline">
                      thehotline.org
                    </a>
                  </p>
                );
              }
              if (
                article.slug === "personality-traits-vs-personality-disorders" &&
                paragraph.startsWith("This article is for educational context only.")
              ) {
                return (
                  <aside key={index} className="rounded-lg border border-primary/30 p-5">
                    {paragraph}
                  </aside>
                );
              }
              if (
                article.slug === "karpman-drama-triangle" &&
                paragraph.startsWith("The drama triangle is a helpful lens")
              ) {
                return (
                  <aside key={index} className="rounded-lg border border-primary/30 p-5">
                    {paragraph}
                  </aside>
                );
              }
              if (
                article.slug === "love-bombing-trauma-bonding-toxic-relationships" &&
                paragraph.startsWith("If you are in an abusive relationship, support is available.")
              ) {
                return (
                  <aside key={index} className="rounded-lg border border-primary/30 p-5">
                    <p>{paragraph}</p>
                    <a href="https://www.thehotline.org/" className="text-primary underline">
                      thehotline.org
                    </a>
                  </aside>
                );
              }
              if (
                (attachmentComparisons[article.slug] ||
                  article.slug === "disorganized-fearful-avoidant-attachment" ||
                  article.slug === "why-avoidant-people-pull-away-when-they-care" ||
                  article.slug === "the-two-dimensions-of-attachment" ||
                  article.slug === "why-someone-can-love-you-and-still-push-you-away" ||
                  article.slug ===
                    "why-intermittent-reinforcement-makes-relationships-feel-addictive" ||
                  article.slug ===
                    "why-anxious-and-avoidant-people-become-addicted-to-each-other") &&
                !paragraph.startsWith("#") &&
                paragraph.includes("](/")
              ) {
                return (
                  <p key={index}>
                    {paragraph.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, partIndex) => {
                      const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
                      return match ? (
                        <a key={partIndex} href={match[2]} className="text-primary underline">
                          {match[1]}
                        </a>
                      ) : (
                        part
                      );
                    })}
                  </p>
                );
              }
              if (
                (article.slug === "understanding-the-dark-triad" ||
                  article.slug === "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder" ||
                  article.slug === "personality-traits-vs-personality-disorders" ||
                  article.slug === "karpman-drama-triangle" ||
                  article.slug === "the-five-love-languages" ||
                  article.slug === "love-bombing-trauma-bonding-toxic-relationships" ||
                  article.slug === "codependency-vs-anxious-attachment" ||
                  article.slug === "cognitive-function-stacks" ||
                  article.slug === "why-avoidant-people-pull-away-when-they-care" ||
                  article.slug === "the-two-dimensions-of-attachment" ||
                  article.slug === "why-someone-can-love-you-and-still-push-you-away" ||
                  article.slug ===
                    "why-intermittent-reinforcement-makes-relationships-feel-addictive" ||
                  article.slug ===
                    "why-anxious-and-avoidant-people-become-addicted-to-each-other") &&
                paragraph.startsWith("|")
              ) {
                const rows = paragraph
                  .split("\n")
                  .map((line) =>
                    line
                      .split("|")
                      .slice(1, -1)
                      .map((cell) => cell.trim()),
                  )
                  .filter((row) => !row.every((cell) => /^[-:]+$/.test(cell)));
                const [headers, ...body] = rows;
                return (
                  <div key={index} className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-primary/20">
                          {headers?.map((cell) => (
                            <th key={cell} scope="col" className="px-2 py-2 text-gold">
                              {cell}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {body.map(([first, ...cells]) => (
                          <tr key={first} className="border-b border-primary/10">
                            <th scope="row" className="px-2 py-2 font-medium">
                              {first?.replace(/\*\*/g, "")}
                            </th>
                            {cells.map((cell, cellIndex) => (
                              <td key={cellIndex} className="px-2 py-2">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              if (
                (article.slug === "understanding-the-dark-triad" ||
                  article.slug === "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder" ||
                  article.slug === "personality-traits-vs-personality-disorders" ||
                  article.slug === "karpman-drama-triangle" ||
                  article.slug === "the-five-love-languages" ||
                  article.slug === "love-bombing-trauma-bonding-toxic-relationships" ||
                  article.slug === "codependency-vs-anxious-attachment" ||
                  article.slug === "disorganized-fearful-avoidant-attachment" ||
                  article.slug === "the-two-dimensions-of-attachment" ||
                  article.slug === "why-someone-can-love-you-and-still-push-you-away" ||
                  article.slug ===
                    "why-intermittent-reinforcement-makes-relationships-feel-addictive" ||
                  article.slug ===
                    "why-anxious-and-avoidant-people-become-addicted-to-each-other") &&
                paragraph.startsWith("- ")
              ) {
                return (
                  <ul key={index} className="list-disc space-y-2 pl-6">
                    {paragraph.split("\n").map((item, itemIndex) => (
                      <li key={itemIndex}>
                        {item
                          .slice(2)
                          .split(/(\[[^\]]+\]\(\/[^)]+\)|\*\*[^*]+\*\*)/g)
                          .map((part, partIndex) => {
                            const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
                            if (match) {
                              return (
                                <a
                                  key={partIndex}
                                  href={match[2]}
                                  className="text-primary underline"
                                >
                                  {match[1]}
                                </a>
                              );
                            }
                            if (part.startsWith("**")) {
                              return <strong key={partIndex}>{part.slice(2, -2)}</strong>;
                            }
                            return part;
                          })}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (
                (article.slug === "cognitive-function-stacks" ||
                  article.slug === "codependency-vs-anxious-attachment" ||
                  article.slug === "love-bombing-trauma-bonding-toxic-relationships" ||
                  article.slug === "the-five-love-languages" ||
                  article.slug === "karpman-drama-triangle" ||
                  article.slug === "personality-traits-vs-personality-disorders" ||
                  article.slug === "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder" ||
                  article.slug === "understanding-the-dark-triad") &&
                !paragraph.startsWith("#") &&
                !/^1\. /.test(paragraph)
              ) {
                return (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph
                      .split(/(\[[^\]]+\]\(\/[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g)
                      .map((part, partIndex) => {
                        const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
                        if (match) {
                          return (
                            <a key={partIndex} href={match[2]} className="text-primary underline">
                              {match[1]}
                            </a>
                          );
                        }
                        if (part.startsWith("**")) {
                          return <strong key={partIndex}>{part.slice(2, -2)}</strong>;
                        }
                        if (part.startsWith("*")) {
                          return <em key={partIndex}>{part.slice(1, -1)}</em>;
                        }
                        return part;
                      })}
                  </p>
                );
              }
              if (article.slug === "can-your-mbti-type-change") {
                if (paragraph === "[[mbti-type-change-comparison]]") {
                  const rows = [
                    [
                      "Time course",
                      "Often gradual across years",
                      "May occur between short retests",
                    ],
                    [
                      "Context",
                      "Persists across multiple settings",
                      "Often tied to a role or situation",
                    ],
                    [
                      "Scores",
                      "Repeated shifts on comparable trait measures",
                      "Near-cutoff letter flips",
                    ],
                    [
                      "Influences",
                      "Sustained habits and life experiences",
                      "Stress, mood or masking at work",
                    ],
                    [
                      "Example",
                      "Increasing conscientiousness over adulthood",
                      "Testing as J during a deadline",
                    ],
                  ];
                  return (
                    <div key={index} className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <caption className="pb-3 text-left text-muted-foreground">
                          Lasting trait change compared with temporary test drift
                        </caption>
                        <thead>
                          <tr className="border-b border-primary/20">
                            <th scope="col" className="px-2 py-2 text-gold">
                              Feature
                            </th>
                            <th scope="col" className="px-2 py-2 text-gold">
                              True personality shift
                            </th>
                            <th scope="col" className="px-2 py-2 text-gold">
                              Temporary test drift
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map(([feature, lasting, temporary]) => (
                            <tr key={feature} className="border-b border-primary/10">
                              <th scope="row" className="px-2 py-2 font-medium">
                                {feature}
                              </th>
                              <td className="px-2 py-2">{lasting}</td>
                              <td className="px-2 py-2">{temporary}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                if (!paragraph.startsWith("#") && paragraph.includes("](/")) {
                  return (
                    <p key={index}>
                      {paragraph.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, partIndex) => {
                        const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
                        return match ? (
                          <a key={partIndex} href={match[2]} className="text-primary underline">
                            {match[1]}
                          </a>
                        ) : (
                          part
                        );
                      })}
                    </p>
                  );
                }
              }
              if (article.slug === "what-high-sensitivity-actually-is") {
                if (paragraph === "[[high-sensitivity-assessment-cta]]") {
                  return (
                    <aside key={index} className="panel p-4 text-sm leading-relaxed">
                      <p className="font-medium text-gold">Explore your sensitivity</p>
                      <p className="mt-2 text-muted-foreground">
                        Take the free Highly Sensitive Person assessment to reflect on your
                        responsiveness to sensory and emotional input. It is not a diagnostic test.
                      </p>
                      <a
                        href="/tests/highly-sensitive-person"
                        className="mt-3 inline-block text-primary underline"
                      >
                        Take the free HSP assessment →
                      </a>
                    </aside>
                  );
                }
                if (!paragraph.startsWith("#") && paragraph.includes("](/")) {
                  return (
                    <p key={index}>
                      {paragraph.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, partIndex) => {
                        const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
                        return match ? (
                          <a key={partIndex} href={match[2]} className="text-primary underline">
                            {match[1]}
                          </a>
                        ) : (
                          part
                        );
                      })}
                    </p>
                  );
                }
              }
              if (article.slug === "cognitive-functions-explained") {
                if (paragraph === "[[cognitive-function-stack-table]]") {
                  const stacks = [
                    ["ISTJ", "Si", "Te", "Fi", "Ne"],
                    ["ISFJ", "Si", "Fe", "Ti", "Ne"],
                    ["INFJ", "Ni", "Fe", "Ti", "Se"],
                    ["INTJ", "Ni", "Te", "Fi", "Se"],
                    ["ISTP", "Ti", "Se", "Ni", "Fe"],
                    ["ISFP", "Fi", "Se", "Ni", "Te"],
                    ["INFP", "Fi", "Ne", "Si", "Te"],
                    ["INTP", "Ti", "Ne", "Si", "Fe"],
                    ["ESTP", "Se", "Ti", "Fe", "Ni"],
                    ["ESFP", "Se", "Fi", "Te", "Ni"],
                    ["ENFP", "Ne", "Fi", "Te", "Si"],
                    ["ENTP", "Ne", "Ti", "Fe", "Si"],
                    ["ESTJ", "Te", "Si", "Ne", "Fi"],
                    ["ESFJ", "Fe", "Si", "Ne", "Ti"],
                    ["ENFJ", "Fe", "Ni", "Se", "Ti"],
                    ["ENTJ", "Te", "Ni", "Se", "Fi"],
                  ];
                  return (
                    <div key={index} className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <caption className="pb-3 text-left text-muted-foreground">
                          Cognitive function stacks for all 16 MBTI types
                        </caption>
                        <thead>
                          <tr className="border-b border-primary/20">
                            {["Type", "Dominant", "Auxiliary", "Tertiary", "Inferior"].map(
                              (label) => (
                                <th key={label} scope="col" className="px-2 py-2 text-gold">
                                  {label}
                                </th>
                              ),
                            )}
                          </tr>
                        </thead>
                        <tbody>
                          {stacks.map(([type, ...functions]) => (
                            <tr key={type} className="border-b border-primary/10">
                              <th scope="row" className="px-2 py-2 font-medium">
                                <Link
                                  to="/mbti/$type"
                                  params={{ type: type?.toLowerCase() ?? "" }}
                                  className="text-primary underline"
                                >
                                  {type}
                                </Link>
                              </th>
                              {functions.map((fn) => (
                                <td key={fn} className="px-2 py-2">
                                  {fn}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                if (paragraph === "[[cognitive-function-assessment-cta]]") {
                  return (
                    <aside key={index} className="panel p-4 text-sm leading-relaxed">
                      <p className="font-medium text-gold">Explore your cognitive preferences</p>
                      <p className="mt-2 text-muted-foreground">
                        Explore eight independent cognitive preferences with our original
                        reflection, or compare your four-letter MBTI type with the theoretical stack
                        above.
                      </p>
                      <a
                        href="/tests/cognitive-functions"
                        className="mt-3 block text-primary underline"
                      >
                        Take the free Cognitive Functions assessment
                      </a>
                      <a href="/tests/mbti" className="mt-3 inline-block text-primary underline">
                        Take the free MBTI assessment →
                      </a>
                    </aside>
                  );
                }
                if (!paragraph.startsWith("#") && paragraph.includes("](/")) {
                  return (
                    <p key={index}>
                      {paragraph.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, partIndex) => {
                        const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
                        return match ? (
                          <a key={partIndex} href={match[2]} className="text-primary underline">
                            {match[1]}
                          </a>
                        ) : (
                          part
                        );
                      })}
                    </p>
                  );
                }
              }
              if (paragraph.startsWith("## ")) {
                return (
                  <h2 key={index} className="pt-4 font-display text-2xl text-gold">
                    {paragraph.slice(3)}
                  </h2>
                );
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={index} className="font-display text-xl text-foreground">
                    {paragraph.slice(4)}
                  </h3>
                );
              }
              if (paragraph.startsWith("Key distinguishing signs include:")) {
                const [intro, ...items] = paragraph.split("\n\n");
                return (
                  <div key={index} className="space-y-3">
                    <p>{intro}</p>
                    <ul className="space-y-2 pl-5 text-muted-foreground">
                      {items
                        .flatMap((item) => item.split("\n"))
                        .filter(Boolean)
                        .map((item) => (
                          <li key={item} className="list-disc">
                            {item.replace(/^- /, "")}
                          </li>
                        ))}
                    </ul>
                  </div>
                );
              }
              if (/^1\. /.test(paragraph) && /\n2\. /.test(paragraph)) {
                return (
                  <ol key={index} className="list-decimal space-y-2 pl-6">
                    {paragraph.split("\n").map((item, itemIndex) => (
                      <li key={itemIndex}>{item.replace(/^\d+\. /, "")}</li>
                    ))}
                  </ol>
                );
              }
              if (article.slug === "typology-for-beginners" && paragraph.includes("](/")) {
                return (
                  <p key={index}>
                    {paragraph.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, partIndex) => {
                      const match = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
                      return match ? (
                        <a key={partIndex} href={match[2]} className="text-primary underline">
                          {match[1]}
                        </a>
                      ) : (
                        part
                      );
                    })}
                  </p>
                );
              }
              return <p key={index}>{paragraph}</p>;
            })}
          </div>
        </div>

        {article.slug === "the-five-love-languages" && (
          <aside className="panel mt-8 p-6 sm:p-8">
            <h2 className="font-display text-2xl text-gold">Explore your affection preferences</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Use the free Love Styles assessment to compare five forms of affection. Treat scores
              as a conversation starter, not a compatibility prediction or a clinical measure.
            </p>
            <a
              href="/tests/love-styles"
              className="mt-4 inline-block rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
            >
              Take the free Love Styles assessment →
            </a>
          </aside>
        )}
        {agencyInventory?.articleSlugs?.includes(article.slug) && (
          <aside className="panel mt-8 p-6 sm:p-8">
            <h2 className="font-display text-xl text-gold">Explore your sense of agency</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {article.slug === "psychological-reactance-and-autonomy-threat"
                ? "Explore the distinction between self-directed decisions, external control, and defensive autonomy protection."
                : article.slug === "psychological-reactance"
                  ? "Distinguish confidence in deliberate action from the urge to protect autonomy under pressure."
                  : article.slug === "what-resilience-really-means"
                    ? "Reflect on where you perceive influence and where you protect independence. Resilience can involve accepting help as well as taking action."
                    : "Explore the distinction between strategic preparation, uncertainty attribution and defensive control."}{" "}
              This original 16-item reflection is educational, not a validated clinical measure.
            </p>
            <Link
              to="/tests/$slug"
              params={{ slug: agencyInventory.slug }}
              search={{ r: undefined, person: undefined }}
              className="mt-3 inline-block text-primary underline"
            >
              Take the free {agencyInventory.name} →
            </Link>
          </aside>
        )}

        {article.slug === "what-resilience-really-means" && (
          <aside className="panel mt-8 p-6 sm:p-8">
            <h2 className="font-display text-xl text-gold">Reflect on your coping resources</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The free original 12-item reflection explores self-reported adaptation, support and
              recovery. It is not a standardized or diagnostic resilience scale.
            </p>
            <a href="/tests/resilience" className="mt-3 inline-block text-primary underline">
              Take the free Resilience assessment →
            </a>
          </aside>
        )}

        {isTherapy && (
          <section className="panel mt-8 p-5">
            <h2 className="font-display text-xl text-gold">Explore related guides</h2>
            <p className="mt-3">
              <Link to="/personality-disorders" className="text-primary underline">
                Personality disorders
              </Link>
            </p>
            {relatedDisorders.length > 0 && (
              <>
                <p className="mt-3 text-sm text-muted-foreground">
                  Related personality disorder guides. These educational links do not imply that
                  this therapy is an established treatment for every disorder listed.
                </p>
                <ul className="mt-3 space-y-2">
                  {relatedDisorders.map((pd) => (
                    <li key={pd.slug}>
                      <Link
                        to="/personality-disorders/$slug"
                        params={{ slug: pd.slug }}
                        className="text-primary underline"
                      >
                        {pd.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {clinicalBoundaries[pd.slug]}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {article.slug === "schema-therapy" && (
              <p className="mt-3">
                <Link to="/attachment" className="text-primary underline">
                  Attachment Theory
                </Link>
              </p>
            )}
            {article.slug === "internal-family-systems-ifs-therapy" && (
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p>
                  Therapeutic parts language is not a diagnostic test for dissociation. Explore the
                  clinical distinctions:
                </p>
                <p>
                  <a
                    href="/trauma/dissociative-identity-disorder"
                    className="text-primary underline"
                  >
                    Dissociative Identity Disorder (DID)
                  </a>
                </p>
                <p>
                  <a
                    href="/trauma/depersonalization-derealization-disorder"
                    className="text-primary underline"
                  >
                    Depersonalization / Derealization Disorder (DPDR)
                  </a>
                </p>
              </div>
            )}
            {article.slug === "jungian-therapy" && (
              <p className="mt-3">
                <Link to="/mbti" className="text-primary underline">
                  MBTI and psychological types
                </Link>
              </p>
            )}
            <p className="mt-3">
              <a href="/therapy" className="text-primary underline">
                All therapy and treatment approaches
              </a>
            </p>
          </section>
        )}

        {attachmentComparisons[article.slug] && (
          <section className="panel mt-8 p-6 sm:p-8">
            <h2 className="font-display text-xl text-gold">Comparison at a glance</h2>
            <div
              className="mt-4 overflow-x-auto"
              tabIndex={0}
              role="region"
              aria-label="Scrollable comparison table"
            >
              <table className="w-full border-collapse text-left text-sm">
                <caption className="pb-3 text-left text-muted-foreground">
                  Common tendencies, not diagnostic criteria.
                </caption>
                <thead>
                  <tr className="border-b border-primary/20">
                    {attachmentComparisons[article.slug]?.[0]?.map((cell) => (
                      <th key={cell} scope="col" className="px-3 py-2 text-gold">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {attachmentComparisons[article.slug]?.slice(1).map(([first, ...cells]) => (
                    <tr key={first} className="border-b border-primary/10">
                      <th scope="row" className="px-3 py-2 font-medium">
                        {first}
                      </th>
                      {cells.map((cell, index) => (
                        <td key={index} className="px-3 py-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {readingReferences[article.slug] && (
          <section className="panel mt-8 p-6 sm:p-8">
            <h2 className="font-display text-xl text-gold">
              {normalizedReferenceSlugs.has(article.slug)
                ? "References and Further Reading"
                : "References and further reading"}
            </h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm text-muted-foreground">
              {readingReferences[article.slug]?.map((reference) => (
                <li key={reference}>
                  {normalizedReferenceSlugs.has(article.slug)
                    ? reference.split(/(DOI: 10\.\S+?)(?=\.$)/).map((part, i) =>
                        part.startsWith("DOI: 10.") ? (
                          <a
                            key={i}
                            href={`https://doi.org/${part.slice(5)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary underline"
                          >
                            {part}
                          </a>
                        ) : (
                          part
                        ),
                      )
                    : reference}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Cosmic Dossier editorial content. Historical theories are presented for educational
              context, not as established clinical findings.
            </p>
          </section>
        )}

        {[
          "personality-traits-vs-personality-disorders",
          "what-actually-happens-during-an-attachment-trigger",
          "the-two-dimensions-of-attachment",
          "disorganized-fearful-avoidant-attachment",
        ].includes(article.slug) && (
          <section className="panel mt-8 p-6 sm:p-8">
            <h2 className="font-display text-xl text-gold">Related clinical anxiety guides</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Personality and attachment patterns can overlap with anxiety symptoms, but neither
              establishes a clinical diagnosis. Explore our{" "}
              <a href="/anxiety-disorders" className="text-primary underline">
                anxiety disorders library
              </a>{" "}
              for diagnostic distinctions and evidence-based care.
            </p>
            {article.slug !== "personality-traits-vs-personality-disorders" && (
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Compare attachment-related distress with{" "}
                <a
                  href="/anxiety-disorders/separation-anxiety-disorder"
                  className="text-primary underline"
                >
                  separation anxiety disorder
                </a>{" "}
                and{" "}
                <a
                  href="/anxiety-disorders/generalized-anxiety-disorder"
                  className="text-primary underline"
                >
                  generalized anxiety disorder
                </a>
                .
              </p>
            )}
          </section>
        )}

        {contextualRelated.length > 0 ? (
          <section className="mt-8">
            <div className="flex items-center gap-3 text-xs text-primary/80">
              <span className="tracking-cosmic">RELATED FILES</span>
              <span className="h-px flex-1 bg-primary/20" />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {contextualRelated.map((item) => (
                <Link
                  key={item.slug}
                  to="/articles/$slug"
                  params={{ slug: item.slug }}
                  className="panel block p-5 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <p className="text-[0.65rem] uppercase tracking-widest text-primary/70">
                    {item.category}
                  </p>
                  <h2 className="mt-2 font-display text-lg text-foreground">{item.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{item.excerpt}</p>
                </Link>
              ))}
            </div>
            {article.slug === "limerence-vs-love-psychology" && (
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Explore the{" "}
                <Link to="/attachment" className="text-primary underline">
                  attachment theory guide
                </Link>
                , including{" "}
                <Link
                  to="/attachment/$slug"
                  params={{ slug: "anxious" }}
                  className="text-primary underline"
                >
                  anxious attachment
                </Link>{" "}
                and{" "}
                <Link
                  to="/attachment/$slug"
                  params={{ slug: "fearful-avoidant" }}
                  className="text-primary underline"
                >
                  fearful-avoidant attachment
                </Link>
                .
              </p>
            )}
          </section>
        ) : null}

        {[
          "typology-for-beginners",
          "cognitive-functions-explained",
          "cognitive-function-stacks",
          "is-mbti-scientifically-valid",
          "can-your-mbti-type-change",
          "common-mbti-typing-mistakes",
          "why-two-people-with-the-same-mbti-type-can-be-completely-different",
        ].includes(article.slug) && (
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Explore the complete framework in our{" "}
            <Link to="/mbti" className="text-primary underline">
              guide to all 16 MBTI personality types
            </Link>
            , including a function-stack comparison and further reading.
          </p>
        )}

        {["cognitive-functions-explained", "cognitive-function-stacks"].includes(article.slug) && (
          <aside className="panel mt-8 space-y-2 p-6">
            <h2 className="font-display text-xl text-gold">
              Explore all eight cognitive preferences
            </h2>
            <p className="text-sm text-muted-foreground">
              Our original 64-item reflection scores each preference independently, without
              assigning a fixed type or claiming psychometric validation.
            </p>
            <a href="/tests/cognitive-functions" className="text-sm text-primary underline">
              Take the free Cognitive Functions assessment
            </a>
          </aside>
        )}
        <div className="panel mt-8 p-6 sm:p-8">
          <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
          <h2 className="mt-2 font-display text-2xl text-gold">See the pattern in context.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Personality is best understood through multiple lenses. Cosmic Dossier combines
            attachment style with personality assessments and symbolic astrology to create a
            broader, personalized picture.
          </p>
          <GoldLink to="/input" className="mt-5 inline-flex">
            Build My Dossier →
          </GoldLink>
        </div>

        <section className="mt-12">
          <div className="flex items-center gap-3 text-xs text-primary/80">
            <span className="tracking-cosmic">MORE FILES</span>
            <span className="h-px flex-1 bg-primary/20" />
          </div>
          <div className="mt-5 grid gap-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/articles/$slug"
                params={{ slug: item.slug }}
                className="panel p-5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <p className="text-[0.65rem] uppercase tracking-widest text-primary/70">
                  {item.category}
                </p>
                <h3 className="mt-2 font-display text-xl text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
        {isTherapy && (
          <section className="panel mt-6 p-5 text-sm leading-7 text-muted-foreground">
            <h2 className="font-display text-xl text-gold">Explore treatment in context</h2>
            <p className="mt-2">
              Treatment evidence varies by diagnosis and protocol. Explore the clinical guides for
              additional context.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href="/therapy" className="text-primary underline">
                Therapy directory
              </a>
              <a href="/trauma" className="text-primary underline">
                Trauma and stressor-related patterns
              </a>
              <a href="/trauma/complex-ptsd" className="text-primary underline">
                Complex PTSD
              </a>
              <a href="/anxiety-disorders" className="text-primary underline">
                Anxiety disorders
              </a>
            </div>
          </section>
        )}
        {article.slug === "personality-traits-vs-personality-disorders" && (
          <section className="panel mt-6 p-5 text-sm leading-7 text-muted-foreground">
            <h2 className="font-display text-xl text-gold">
              Trauma and personality: a clinical distinction
            </h2>
            <p className="mt-2">
              Trauma-related changes in self-concept, emotion regulation, and relationships may
              resemble personality disorder features. These conditions have distinct diagnostic
              requirements and may coexist. Read our{" "}
              <a href="/trauma/complex-ptsd" className="text-primary underline">
                complex PTSD differential guide
              </a>{" "}
              and{" "}
              <a href="/trauma/attachment-trauma" className="text-primary underline">
                attachment trauma guide
              </a>
              .
            </p>
          </section>
        )}
        <MoodRelated group="therapy" slug={article.slug} />
      </article>
    </main>
  );
}
