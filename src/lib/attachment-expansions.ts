import type { AttachmentSlug } from "./attachment-styles";

export type AttachmentExpansion = {
  triggers: string[];
  scripts: [string, string, string][];
  differential: string[];
  clinicalLinks: [string, string][];
  growth: string[];
  therapies: [string, string, string][];
  faq: [string, string][];
  references: string[];
};

export const ATTACHMENT_EXPANSIONS: Partial<Record<AttachmentSlug, AttachmentExpansion>> = {
  "secure": {
    "triggers": [
      "Secure attachment does not prevent distress. A disagreement, unexplained absence, or loss can activate the attachment system. Mikulincer and Shaver describe security as supporting flexible proximity seeking and a return to exploration once distress subsides. A secure person can ask for help without interpreting the need itself as failure.",
      "An abrupt message may produce physical tension and concern. Rather than treating that sensation as proof of rejection, a person can consider other explanations and ask for clarification. Accurate threat appraisal means remaining open to concerning evidence as well as reassuring information. Trust is not an obligation to overlook repeated dishonesty.",
      "Co-regulation involves drawing on another person's responsive presence to manage distress. A conversation, shared quiet, or agreement about when to reconnect may help. Independent regulation remains available when support is temporarily absent. Neither capacity cancels the other.",
      "After a rupture, flexible repair involves acknowledging harm, listening to another perspective, and negotiating change. A person may need time to recover before discussing a painful subject. When boundaries are repeatedly violated, security may involve leaving rather than pursuing reconciliation. The goal is not permanent calm but enough flexibility to choose a response that fits the situation."
    ],
    "scripts": [
      [
        "Abrupt message",
        "I'll pretend nothing is wrong.",
        "Your message sounded shorter than usual. Is everything okay between us?"
      ],
      [
        "Overwhelming conflict",
        "We must finish this now.",
        "I want to resolve this. Can we return to it after dinner?"
      ],
      [
        "Repeated reassurance requests",
        "I'll cancel my plans.",
        "I care about you, and I'll check in tonight. I'm still keeping my plans."
      ]
    ],
    "differential": [
      "Security can resemble emotional detachment because both may involve little outward drama. The distinction becomes clearer when intimacy requires emotional participation. A secure adult can choose solitude and still respond to another person's vulnerability; defensive detachment may involve minimizing the importance of the need itself. A reserved temperament is not evidence of avoidance.",
      "Conflict avoidance is another lookalike. A relationship without arguments may be peaceful, or it may depend on one person never raising difficult subjects. Security allows disagreement without treating it as a referendum on the relationship. Postponing a discussion can be constructive when the issue is subsequently revisited.",
      "People-pleasing compliance can look generous. The question is whether kindness remains freely chosen when saying no is possible. A securely functioning adult can disappoint someone without automatically assuming affection must be earned back through accommodation. Boundaries may still feel uncomfortable.",
      "Security is not a clinical designation and cannot rule out depression, anxiety, trauma-related difficulties, or personality disorders. Someone can experience psychological symptoms while maintaining responsive relationships. Conversely, someone reporting little distress may struggle with mutual dependence. Context, flexibility, and consequences matter more than outward composure."
    ],
    "clinicalLinks": [],
    "growth": [
      "Maintaining security requires practicing relational capacities during periods when they become harder to access. Illness, bereavement, financial pressure, or unpredictable behavior can temporarily increase anxiety or withdrawal. Notice physical overload before attempting difficult conversations. Walking or comfortable, slower breathing may help you respond deliberately.",
      "Earned security describes the possibility of secure functioning despite adverse early experiences. In Adult Attachment Interview research, it refers specifically to secure states of mind in people reporting difficult childhood relationships. It is not identical to a secure score on a romantic attachment questionnaire. Reflective work, supportive relationships, and therapy may contribute to changing expectations.",
      "With an insecure partner, warmth works best alongside limits. Offer predictable contact and follow through on agreements without taking responsibility for eliminating every uncomfortable feeling. Anxiety does not require surrendering privacy; avoidance does not require accepting indefinite silence.",
      "Practice repair by naming your contribution without accepting responsibility for everything that happened. Ask what would make future interactions more workable and observe whether both people participate. Security is sustained through reciprocal responsiveness rather than one person's ability to absorb unlimited relational strain."
    ],
    "therapies": [
      [
        "emotionally-focused-therapy-eft",
        "Emotionally Focused Therapy",
        "Helps couples recognize interaction cycles and communicate underlying attachment needs."
      ],
      [
        "interpersonal-therapy-ipt",
        "Interpersonal Therapy",
        "Can address relationship transitions, grief, and interpersonal disputes associated with depression."
      ]
    ],
    "faq": [
      [
        "Can a securely attached person become insecure in an unhealthy relationship?",
        "Yes. Repeated betrayal, unpredictable availability, or coercion can undermine trust even when someone previously felt secure. Increased vigilance may reflect accurate learning about an unsafe environment rather than a permanent personality change."
      ],
      [
        "What is earned secure attachment?",
        "Earned security describes secure functioning despite difficult early relationships, although its original research meaning concerns Adult Attachment Interview classifications. It may involve developing coherent understanding of one's history and more flexible expectations through later experiences."
      ],
      [
        "How do securely attached people handle conflict?",
        "They generally have greater flexibility to express concerns, hear another perspective, and return after taking space. They may still become defensive or angry, but repair involves acknowledging impact and making changes."
      ],
      [
        "Can someone be secure in friendships but insecure in romance?",
        "Yes. Expectations vary across relationships because each has its own history and emotional demands. Someone who trusts longstanding friends may become vigilant with romantic partners after experiences of inconsistency or betrayal."
      ],
      [
        "What percentage of adults have a secure attachment style?",
        "Hazan and Shaver's 1987 study reported approximately 56 percent classified themselves as secure using a three-category measure. This historical sample estimate is not a universal population rate; percentages vary by sample, culture, and measurement method."
      ]
    ],
    "references": [
      "Ainsworth, Mary D. S., Blehar, Mary C., Waters, Everett, & Wall, Sally. (1978). Patterns of Attachment: A Psychological Study of the Strange Situation. Lawrence Erlbaum Associates.",
      "Hazan, Cindy, & Shaver, Phillip R. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511–524. doi:10.1037/0022-3514.52.3.511",
      "Mikulincer, Mario, & Shaver, Phillip R. (2016). Attachment in Adulthood: Structure, Dynamics, and Change (2nd ed.). Guilford Press.",
      "Roisman, Glenn I., Padron, Elena, Sroufe, L. Alan, & Egeland, Byron. (2002). Earned-secure attachment status in retrospect and prospect. Child Development, 73(4), 1204–1219. doi:10.1111/1467-8624.00467"
    ]
  }
};
