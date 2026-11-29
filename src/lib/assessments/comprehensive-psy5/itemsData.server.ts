// Public-domain IPIP CAT-PD-SF v1.1: https://ipip.ori.org/newCAT-PD-SFv1.1Keys.htm
import type { Item, Pair } from "./scoringEngine";
export type TraitItem = Extract<Item, { scale: string }> & { sfId: number; catId: number; text: string };
export const traitItems: readonly TraitItem[] = [
  {
    "id": "cat_pd_001",
    "sfId": 1,
    "catId": 1558,
    "scale": "Affective Lability",
    "key": "+",
    "text": "Have frequent mood swings."
  },
  {
    "id": "cat_pd_002",
    "sfId": 2,
    "catId": 1152,
    "scale": "Mistrust",
    "key": "+",
    "text": "Feel like people often are out to get something from me."
  },
  {
    "id": "cat_pd_003",
    "sfId": 3,
    "catId": 1971,
    "scale": "Exhibitionism",
    "key": "+",
    "text": "Love to be the center of attention."
  },
  {
    "id": "cat_pd_004",
    "sfId": 4,
    "catId": 185,
    "scale": "Submissiveness",
    "key": "+",
    "text": "Am easily controlled by others in my life."
  },
  {
    "id": "cat_pd_005",
    "sfId": 5,
    "catId": 744,
    "scale": "Callousness",
    "key": "-",
    "text": "Care about others."
  },
  {
    "id": "cat_pd_006",
    "sfId": 6,
    "catId": 2414,
    "scale": "Fantasy Proneness",
    "key": "+",
    "text": "Sometimes get lost in my daydreams."
  },
  {
    "id": "cat_pd_007",
    "sfId": 7,
    "catId": 1721,
    "scale": "Self Harm",
    "key": "+",
    "text": "Have urges to cut myself."
  },
  {
    "id": "cat_pd_008",
    "sfId": 8,
    "catId": 816,
    "scale": "Grandiosity",
    "key": "+",
    "text": "Deserve special treatment from others."
  },
  {
    "id": "cat_pd_009",
    "sfId": 9,
    "catId": 1303,
    "scale": "Cognitive Problems",
    "key": "+",
    "text": "Frequently get things mixed up in my head."
  },
  {
    "id": "cat_pd_010",
    "sfId": 10,
    "catId": 1155,
    "scale": "Anxiousness",
    "key": "+",
    "text": "Feel my anxiety overwhelms me."
  },
  {
    "id": "cat_pd_011",
    "sfId": 11,
    "catId": 1114,
    "scale": "Unusual Experiences",
    "key": "+",
    "text": "Feel at times that I have left my body and am somehow outside my physical self."
  },
  {
    "id": "cat_pd_012",
    "sfId": 12,
    "catId": 639,
    "scale": "Domineering",
    "key": "+",
    "text": "Boss people around."
  },
  {
    "id": "cat_pd_013",
    "sfId": 13,
    "catId": 1084,
    "scale": "Perfectionism",
    "key": "+",
    "text": "Expect nothing less than perfection."
  },
  {
    "id": "cat_pd_014",
    "sfId": 14,
    "catId": 1328,
    "scale": "Anger",
    "key": "+",
    "text": "Get angry easily."
  },
  {
    "id": "cat_pd_015",
    "sfId": 15,
    "catId": 99,
    "scale": "Peculiarity",
    "key": "+",
    "text": "Am a strange person."
  },
  {
    "id": "cat_pd_016",
    "sfId": 16,
    "catId": 1264,
    "scale": "Anhedonia",
    "key": "+",
    "text": "Find nothing excites me."
  },
  {
    "id": "cat_pd_017",
    "sfId": 17,
    "catId": 345,
    "scale": "Hostile Aggression",
    "key": "+",
    "text": "Am often out for revenge."
  },
  {
    "id": "cat_pd_018",
    "sfId": 18,
    "catId": 2746,
    "scale": "Workaholism",
    "key": "+",
    "text": "Work too much."
  },
  {
    "id": "cat_pd_019",
    "sfId": 19,
    "catId": 1533,
    "scale": "Emotional Detachment",
    "key": "+",
    "text": "Have difficulty expressing my feelings."
  },
  {
    "id": "cat_pd_020",
    "sfId": 20,
    "catId": 2466,
    "scale": "Manipulativeness",
    "key": "+",
    "text": "Take advantage of others."
  },
  {
    "id": "cat_pd_021",
    "sfId": 21,
    "catId": 534,
    "scale": "Unusual Beliefs",
    "key": "+",
    "text": "Believe I have supernatural powers."
  },
  {
    "id": "cat_pd_022",
    "sfId": 22,
    "catId": 2748,
    "scale": "Health Anxiety",
    "key": "+",
    "text": "Worry a lot about catching a serious illness."
  },
  {
    "id": "cat_pd_023",
    "sfId": 23,
    "catId": 1470,
    "scale": "Norm Violation",
    "key": "+",
    "text": "Have always been a rule-breaker."
  },
  {
    "id": "cat_pd_024",
    "sfId": 24,
    "catId": 1048,
    "scale": "Social Withdrawal",
    "key": "-",
    "text": "Enjoy going to social gatherings."
  },
  {
    "id": "cat_pd_025",
    "sfId": 25,
    "catId": 1753,
    "scale": "Rudeness",
    "key": "+",
    "text": "Insult people."
  },
  {
    "id": "cat_pd_026",
    "sfId": 26,
    "catId": 873,
    "scale": "Rigidity",
    "key": "+",
    "text": "Do not like reading or hearing opinions that go against my way of thinking."
  },
  {
    "id": "cat_pd_027",
    "sfId": 27,
    "catId": 1956,
    "scale": "Risk Taking",
    "key": "+",
    "text": "Love dangerous situations."
  },
  {
    "id": "cat_pd_028",
    "sfId": 28,
    "catId": 137,
    "scale": "Relationship Insecurity",
    "key": "+",
    "text": "Am always worried that my partner is going to leave me."
  },
  {
    "id": "cat_pd_029",
    "sfId": 29,
    "catId": 2253,
    "scale": "Non-Perseverance",
    "key": "+",
    "text": "Quickly lose interest in the tasks I start."
  },
  {
    "id": "cat_pd_030",
    "sfId": 30,
    "catId": 982,
    "scale": "Romantic Disinterest",
    "key": "+",
    "text": "Don't think much about sex."
  },
  {
    "id": "cat_pd_031",
    "sfId": 31,
    "catId": 2053,
    "scale": "Irresponsibility",
    "key": "+",
    "text": "Neglect my duties."
  },
  {
    "id": "cat_pd_032",
    "sfId": 32,
    "catId": 2519,
    "scale": "Depressiveness",
    "key": "+",
    "text": "Tend to feel very hopeless."
  },
  {
    "id": "cat_pd_033",
    "sfId": 33,
    "catId": 901,
    "scale": "Non-Planfulness",
    "key": "+",
    "text": "Do things without thinking of the consequences."
  },
  {
    "id": "cat_pd_034",
    "sfId": 34,
    "catId": 1946,
    "scale": "Affective Lability",
    "key": "+",
    "text": "Lose control over my behavior when I'm emotional."
  },
  {
    "id": "cat_pd_035",
    "sfId": 35,
    "catId": 1212,
    "scale": "Mistrust",
    "key": "+",
    "text": "Feel that others are out to get me."
  },
  {
    "id": "cat_pd_036",
    "sfId": 36,
    "catId": 1913,
    "scale": "Exhibitionism",
    "key": "+",
    "text": "Like to stand out in a crowd."
  },
  {
    "id": "cat_pd_037",
    "sfId": 37,
    "catId": 1855,
    "scale": "Submissiveness",
    "key": "+",
    "text": "Let others take advantage of me."
  },
  {
    "id": "cat_pd_038",
    "sfId": 38,
    "catId": 274,
    "scale": "Callousness",
    "key": "+",
    "text": "Am not a caring person."
  },
  {
    "id": "cat_pd_039",
    "sfId": 39,
    "catId": 2424,
    "scale": "Fantasy Proneness",
    "key": "+",
    "text": "Sometimes have fantasies that are overwhelming."
  },
  {
    "id": "cat_pd_040",
    "sfId": 40,
    "catId": 1695,
    "scale": "Self Harm",
    "key": "+",
    "text": "Have thoughts of injuring myself."
  },
  {
    "id": "cat_pd_041",
    "sfId": 41,
    "catId": 2385,
    "scale": "Grandiosity",
    "key": "+",
    "text": "Should get special privileges."
  },
  {
    "id": "cat_pd_042",
    "sfId": 42,
    "catId": 2111,
    "scale": "Cognitive Problems",
    "key": "+",
    "text": "Often feel like my thoughts make no sense."
  },
  {
    "id": "cat_pd_043",
    "sfId": 43,
    "catId": 264,
    "scale": "Anxiousness",
    "key": "+",
    "text": "Am nervous or tense most of the time."
  },
  {
    "id": "cat_pd_044",
    "sfId": 44,
    "catId": 2348,
    "scale": "Unusual Experiences",
    "key": "+",
    "text": "See strange figures or visions when nothing is really there."
  },
  {
    "id": "cat_pd_045",
    "sfId": 45,
    "catId": 1869,
    "scale": "Domineering",
    "key": "+",
    "text": "Like having authority over others."
  },
  {
    "id": "cat_pd_046",
    "sfId": 46,
    "catId": 918,
    "scale": "Perfectionism",
    "key": "+",
    "text": "Don't consider a task finished until it's perfect."
  },
  {
    "id": "cat_pd_047",
    "sfId": 47,
    "catId": 2113,
    "scale": "Anger",
    "key": "+",
    "text": "Often feel overwhelmed with rage."
  },
  {
    "id": "cat_pd_048",
    "sfId": 48,
    "catId": 328,
    "scale": "Peculiarity",
    "key": "+",
    "text": "Am odd."
  },
  {
    "id": "cat_pd_049",
    "sfId": 49,
    "catId": 1208,
    "scale": "Anhedonia",
    "key": "+",
    "text": "Feel that nothing seems to make me feel good."
  },
  {
    "id": "cat_pd_050",
    "sfId": 50,
    "catId": 214,
    "scale": "Hostile Aggression",
    "key": "+",
    "text": "Am excited to inflict pain on others."
  },
  {
    "id": "cat_pd_051",
    "sfId": 51,
    "catId": 105,
    "scale": "Workaholism",
    "key": "+",
    "text": "Am a workaholic, with little time for fun or pleasure."
  },
  {
    "id": "cat_pd_052",
    "sfId": 52,
    "catId": 2535,
    "scale": "Emotional Detachment",
    "key": "+",
    "text": "Think it's best to keep my emotions to myself."
  },
  {
    "id": "cat_pd_053",
    "sfId": 53,
    "catId": 752,
    "scale": "Manipulativeness",
    "key": "+",
    "text": "Cheat to get ahead."
  },
  {
    "id": "cat_pd_054",
    "sfId": 54,
    "catId": 683,
    "scale": "Unusual Beliefs",
    "key": "+",
    "text": "Can see into the future."
  },
  {
    "id": "cat_pd_055",
    "sfId": 55,
    "catId": 375,
    "scale": "Health Anxiety",
    "key": "+",
    "text": "Am prone to complain about my health."
  },
  {
    "id": "cat_pd_056",
    "sfId": 56,
    "catId": 1353,
    "scale": "Norm Violation",
    "key": "+",
    "text": "Get in trouble with the law."
  },
  {
    "id": "cat_pd_057",
    "sfId": 57,
    "catId": 1118,
    "scale": "Social Withdrawal",
    "key": "-",
    "text": "Feel comfortable around people."
  },
  {
    "id": "cat_pd_058",
    "sfId": 58,
    "catId": 2328,
    "scale": "Rudeness",
    "key": "+",
    "text": "Ridicule people."
  },
  {
    "id": "cat_pd_059",
    "sfId": 59,
    "catId": 1243,
    "scale": "Rigidity",
    "key": "+",
    "text": "Find it difficult to consider as valid opinions that differ from my own."
  },
  {
    "id": "cat_pd_060",
    "sfId": 60,
    "catId": 1891,
    "scale": "Risk Taking",
    "key": "+",
    "text": "Like to do frightening things."
  },
  {
    "id": "cat_pd_061",
    "sfId": 61,
    "catId": 447,
    "scale": "Relationship Insecurity",
    "key": "+",
    "text": "Am usually convinced that my friends and romantic partners will betray me."
  },
  {
    "id": "cat_pd_062",
    "sfId": 62,
    "catId": 1535,
    "scale": "Non-Perseverance",
    "key": "+",
    "text": "Have difficulty keeping my attention on a task."
  },
  {
    "id": "cat_pd_063",
    "sfId": 63,
    "catId": 1601,
    "scale": "Romantic Disinterest",
    "key": "+",
    "text": "Have little desire for sex or romance."
  },
  {
    "id": "cat_pd_064",
    "sfId": 64,
    "catId": 1291,
    "scale": "Irresponsibility",
    "key": "-",
    "text": "Follow through with my plans."
  },
  {
    "id": "cat_pd_065",
    "sfId": 65,
    "catId": 398,
    "scale": "Depressiveness",
    "key": "+",
    "text": "Am sad most of the time."
  },
  {
    "id": "cat_pd_066",
    "sfId": 66,
    "catId": 34,
    "scale": "Non-Planfulness",
    "key": "+",
    "text": "Act without planning."
  },
  {
    "id": "cat_pd_067",
    "sfId": 67,
    "catId": 1719,
    "scale": "Affective Lability",
    "key": "+",
    "text": "Have unpredictable emotions and moods."
  },
  {
    "id": "cat_pd_068",
    "sfId": 68,
    "catId": 628,
    "scale": "Mistrust",
    "key": "+",
    "text": "Believe that, sooner or later, people always let you down."
  },
  {
    "id": "cat_pd_069",
    "sfId": 69,
    "catId": 258,
    "scale": "Exhibitionism",
    "key": "+",
    "text": "Am likely to show off if I get the chance."
  },
  {
    "id": "cat_pd_070",
    "sfId": 70,
    "catId": 1843,
    "scale": "Submissiveness",
    "key": "+",
    "text": "Let myself be pushed around."
  },
  {
    "id": "cat_pd_071",
    "sfId": 71,
    "catId": 63,
    "scale": "Callousness",
    "key": "+",
    "text": "Am a cold-hearted person."
  },
  {
    "id": "cat_pd_072",
    "sfId": 72,
    "catId": 2411,
    "scale": "Fantasy Proneness",
    "key": "+",
    "text": "Sometimes find myself in a trance-like state without trying."
  },
  {
    "id": "cat_pd_073",
    "sfId": 73,
    "catId": 1175,
    "scale": "Self Harm",
    "key": "+",
    "text": "Feel that cutting myself helps me feel better."
  },
  {
    "id": "cat_pd_074",
    "sfId": 74,
    "catId": 570,
    "scale": "Grandiosity",
    "key": "+",
    "text": "Believe that I am better than others."
  },
  {
    "id": "cat_pd_075",
    "sfId": 75,
    "catId": 2078,
    "scale": "Cognitive Problems",
    "key": "+",
    "text": "Often space out and lose track of what's going on."
  },
  {
    "id": "cat_pd_076",
    "sfId": 76,
    "catId": 2170,
    "scale": "Anxiousness",
    "key": "+",
    "text": "Panic easily."
  },
  {
    "id": "cat_pd_077",
    "sfId": 77,
    "catId": 1731,
    "scale": "Unusual Experiences",
    "key": "+",
    "text": "Hear voices talking about me when nobody is really there."
  },
  {
    "id": "cat_pd_078",
    "sfId": 78,
    "catId": 1752,
    "scale": "Domineering",
    "key": "+",
    "text": "Insist that others do things my way."
  },
  {
    "id": "cat_pd_079",
    "sfId": 79,
    "catId": 315,
    "scale": "Perfectionism",
    "key": "+",
    "text": "Am not happy until all the details are taken care of."
  },
  {
    "id": "cat_pd_080",
    "sfId": 80,
    "catId": 1356,
    "scale": "Anger",
    "key": "+",
    "text": "Get irritated easily."
  },
  {
    "id": "cat_pd_081",
    "sfId": 81,
    "catId": 1517,
    "scale": "Peculiarity",
    "key": "+",
    "text": "Have been told that my behavior often is bizarre."
  },
  {
    "id": "cat_pd_082",
    "sfId": 82,
    "catId": 278,
    "scale": "Anhedonia",
    "key": "+",
    "text": "Am not a joyful person."
  },
  {
    "id": "cat_pd_083",
    "sfId": 83,
    "catId": 1346,
    "scale": "Hostile Aggression",
    "key": "+",
    "text": "Get even with others."
  },
  {
    "id": "cat_pd_084",
    "sfId": 84,
    "catId": 1647,
    "scale": "Workaholism",
    "key": "+",
    "text": "Have noticed that I put my work ahead of too many other things."
  },
  {
    "id": "cat_pd_085",
    "sfId": 85,
    "catId": 358,
    "scale": "Emotional Detachment",
    "key": "-",
    "text": "Am open about my feelings."
  },
  {
    "id": "cat_pd_086",
    "sfId": 86,
    "catId": 1921,
    "scale": "Manipulativeness",
    "key": "+",
    "text": "Like to trick people into doing things for me."
  },
  {
    "id": "cat_pd_087",
    "sfId": 87,
    "catId": 111,
    "scale": "Unusual Beliefs",
    "key": "+",
    "text": "Am able to read the minds of others."
  },
  {
    "id": "cat_pd_088",
    "sfId": 88,
    "catId": 2080,
    "scale": "Health Anxiety",
    "key": "+",
    "text": "Often am concerned about diseases I might have."
  },
  {
    "id": "cat_pd_089",
    "sfId": 89,
    "catId": 81,
    "scale": "Norm Violation",
    "key": "-",
    "text": "Am a law-abiding citizen."
  },
  {
    "id": "cat_pd_090",
    "sfId": 90,
    "catId": 1790,
    "scale": "Social Withdrawal",
    "key": "+",
    "text": "Keep to myself even when I'm around other people."
  },
  {
    "id": "cat_pd_091",
    "sfId": 91,
    "catId": 2332,
    "scale": "Rudeness",
    "key": "+",
    "text": "Say inappropriate things."
  },
  {
    "id": "cat_pd_092",
    "sfId": 92,
    "catId": 1508,
    "scale": "Rigidity",
    "key": "+",
    "text": "Have been told that I am rigid and inflexible."
  },
  {
    "id": "cat_pd_093",
    "sfId": 93,
    "catId": 1324,
    "scale": "Risk Taking",
    "key": "+",
    "text": "Get a thrill out of doing things that might kill me."
  },
  {
    "id": "cat_pd_094",
    "sfId": 94,
    "catId": 1357,
    "scale": "Relationship Insecurity",
    "key": "+",
    "text": "Get jealous easily."
  },
  {
    "id": "cat_pd_095",
    "sfId": 95,
    "catId": 191,
    "scale": "Non-Perseverance",
    "key": "+",
    "text": "Am easily distracted."
  },
  {
    "id": "cat_pd_096",
    "sfId": 96,
    "catId": 784,
    "scale": "Romantic Disinterest",
    "key": "+",
    "text": "Could easily live without having sex."
  },
  {
    "id": "cat_pd_097",
    "sfId": 97,
    "catId": 1771,
    "scale": "Irresponsibility",
    "key": "-",
    "text": "Keep my appointments."
  },
  {
    "id": "cat_pd_098",
    "sfId": 98,
    "catId": 1315,
    "scale": "Depressiveness",
    "key": "+",
    "text": "Generally focus on the negative side of things."
  },
  {
    "id": "cat_pd_099",
    "sfId": 99,
    "catId": 1761,
    "scale": "Non-Planfulness",
    "key": "+",
    "text": "Jump into things without thinking."
  },
  {
    "id": "cat_pd_100",
    "sfId": 100,
    "catId": 2167,
    "scale": "Affective Lability",
    "key": "+",
    "text": "Overreact to every little thing in life."
  },
  {
    "id": "cat_pd_101",
    "sfId": 101,
    "catId": 2460,
    "scale": "Mistrust",
    "key": "+",
    "text": "Suspect hidden motives in others."
  },
  {
    "id": "cat_pd_102",
    "sfId": 102,
    "catId": 2623,
    "scale": "Exhibitionism",
    "key": "+",
    "text": "Use my looks to get what I want."
  },
  {
    "id": "cat_pd_103",
    "sfId": 103,
    "catId": 2202,
    "scale": "Submissiveness",
    "key": "+",
    "text": "Prefer that others make the major decisions in my life."
  },
  {
    "id": "cat_pd_104",
    "sfId": 104,
    "catId": 1555,
    "scale": "Rigidity",
    "key": "+",
    "text": "Have fixed opinions."
  },
  {
    "id": "cat_pd_105",
    "sfId": 105,
    "catId": 864,
    "scale": "Callousness",
    "key": "+",
    "text": "Do not care how my actions affect others."
  },
  {
    "id": "cat_pd_106",
    "sfId": 106,
    "catId": 1149,
    "scale": "Fantasy Proneness",
    "key": "+",
    "text": "Feel like my imagination can run wild."
  },
  {
    "id": "cat_pd_107",
    "sfId": 107,
    "catId": 1304,
    "scale": "Self Harm",
    "key": "+",
    "text": "Frequently have thoughts about killing myself."
  },
  {
    "id": "cat_pd_108",
    "sfId": 108,
    "catId": 980,
    "scale": "Grandiosity",
    "key": "+",
    "text": "Don't think I should have to wait in lines like others."
  },
  {
    "id": "cat_pd_109",
    "sfId": 109,
    "catId": 2129,
    "scale": "Cognitive Problems",
    "key": "+",
    "text": "Often have disorganized thoughts."
  },
  {
    "id": "cat_pd_110",
    "sfId": 110,
    "catId": 1206,
    "scale": "Anxiousness",
    "key": "+",
    "text": "Feel that my worry and anxiety is out of control."
  },
  {
    "id": "cat_pd_111",
    "sfId": 111,
    "catId": 1579,
    "scale": "Unusual Experiences",
    "key": "+",
    "text": "Have had the feeling that I might not be human."
  },
  {
    "id": "cat_pd_112",
    "sfId": 112,
    "catId": 2005,
    "scale": "Domineering",
    "key": "+",
    "text": "Make demands on others."
  },
  {
    "id": "cat_pd_113",
    "sfId": 113,
    "catId": 2379,
    "scale": "Perfectionism",
    "key": "+",
    "text": "Set high standards for myself and others."
  },
  {
    "id": "cat_pd_114",
    "sfId": 114,
    "catId": 1468,
    "scale": "Anger",
    "key": "+",
    "text": "Have a violent temper."
  },
  {
    "id": "cat_pd_115",
    "sfId": 115,
    "catId": 166,
    "scale": "Peculiarity",
    "key": "+",
    "text": "Am considered to be kind of eccentric."
  },
  {
    "id": "cat_pd_116",
    "sfId": 116,
    "catId": 1714,
    "scale": "Anhedonia",
    "key": "+",
    "text": "Have trouble getting interested in things."
  },
  {
    "id": "cat_pd_117",
    "sfId": 117,
    "catId": 1743,
    "scale": "Hostile Aggression",
    "key": "+",
    "text": "Hurt people."
  },
  {
    "id": "cat_pd_118",
    "sfId": 118,
    "catId": 2742,
    "scale": "Workaholism",
    "key": "+",
    "text": "Work longer hours than most people."
  },
  {
    "id": "cat_pd_119",
    "sfId": 119,
    "catId": 309,
    "scale": "Emotional Detachment",
    "key": "+",
    "text": "Am not good at describing the emotions I feel throughout the day."
  },
  {
    "id": "cat_pd_120",
    "sfId": 120,
    "catId": 800,
    "scale": "Manipulativeness",
    "key": "+",
    "text": "Deceive people."
  },
  {
    "id": "cat_pd_121",
    "sfId": 121,
    "catId": 1692,
    "scale": "Unusual Beliefs",
    "key": "+",
    "text": "Have the power to cast spells on others."
  },
  {
    "id": "cat_pd_122",
    "sfId": 122,
    "catId": 121,
    "scale": "Health Anxiety",
    "key": "+",
    "text": "Am afraid that my life will be cut short by illness."
  },
  {
    "id": "cat_pd_123",
    "sfId": 123,
    "catId": 2319,
    "scale": "Norm Violation",
    "key": "-",
    "text": "Respect authority."
  },
  {
    "id": "cat_pd_124",
    "sfId": 124,
    "catId": 2266,
    "scale": "Social Withdrawal",
    "key": "+",
    "text": "Rarely enjoy being with people."
  },
  {
    "id": "cat_pd_125",
    "sfId": 125,
    "catId": 2383,
    "scale": "Rudeness",
    "key": "+",
    "text": "Shoot my mouth off."
  },
  {
    "id": "cat_pd_126",
    "sfId": 126,
    "catId": 329,
    "scale": "Rigidity",
    "key": "+",
    "text": "Am often accused of being narrow-minded."
  },
  {
    "id": "cat_pd_127",
    "sfId": 127,
    "catId": 2769,
    "scale": "Risk Taking",
    "key": "+",
    "text": "Would do anything to get an adrenaline rush."
  },
  {
    "id": "cat_pd_128",
    "sfId": 128,
    "catId": 2626,
    "scale": "Relationship Insecurity",
    "key": "+",
    "text": "Usually believe that my friends will abandon me."
  },
  {
    "id": "cat_pd_129",
    "sfId": 129,
    "catId": 2256,
    "scale": "Non-Perseverance",
    "key": "+",
    "text": "Quit tasks as soon as I get bored."
  },
  {
    "id": "cat_pd_130",
    "sfId": 130,
    "catId": 1061,
    "scale": "Romantic Disinterest",
    "key": "-",
    "text": "Enjoy sexual experiences intensely."
  },
  {
    "id": "cat_pd_131",
    "sfId": 131,
    "catId": 103,
    "scale": "Irresponsibility",
    "key": "-",
    "text": "Am a very reliable person."
  },
  {
    "id": "cat_pd_132",
    "sfId": 132,
    "catId": 834,
    "scale": "Depressiveness",
    "key": "+",
    "text": "Dislike myself."
  },
  {
    "id": "cat_pd_133",
    "sfId": 133,
    "catId": 70,
    "scale": "Non-Planfulness",
    "key": "-",
    "text": "Am a firm believer in thinking things through."
  },
  {
    "id": "cat_pd_134",
    "sfId": 134,
    "catId": 1797,
    "scale": "Affective Lability",
    "key": "-",
    "text": "Know how to cope."
  },
  {
    "id": "cat_pd_135",
    "sfId": 135,
    "catId": 604,
    "scale": "Mistrust",
    "key": "-",
    "text": "Believe that people are basically honest and good."
  },
  {
    "id": "cat_pd_136",
    "sfId": 136,
    "catId": 1045,
    "scale": "Exhibitionism",
    "key": "+",
    "text": "Enjoy flirting with complete strangers."
  },
  {
    "id": "cat_pd_137",
    "sfId": 137,
    "catId": 1841,
    "scale": "Submissiveness",
    "key": "+",
    "text": "Let myself be directed by others."
  },
  {
    "id": "cat_pd_138",
    "sfId": 138,
    "catId": 701,
    "scale": "Callousness",
    "key": "+",
    "text": "Can't be bothered with others’ needs."
  },
  {
    "id": "cat_pd_139",
    "sfId": 139,
    "catId": 412,
    "scale": "Fantasy Proneness",
    "key": "+",
    "text": "Am sometimes so preoccupied with my own thoughts I don't realize others are trying to speak to me."
  },
  {
    "id": "cat_pd_140",
    "sfId": 140,
    "catId": 1728,
    "scale": "Self Harm",
    "key": "+",
    "text": "Have written a suicide note."
  },
  {
    "id": "cat_pd_141",
    "sfId": 141,
    "catId": 1211,
    "scale": "Grandiosity",
    "key": "+",
    "text": "Feel that others are beneath me."
  },
  {
    "id": "cat_pd_142",
    "sfId": 142,
    "catId": 189,
    "scale": "Cognitive Problems",
    "key": "+",
    "text": "Am easily disoriented."
  },
  {
    "id": "cat_pd_143",
    "sfId": 143,
    "catId": 219,
    "scale": "Anxiousness",
    "key": "+",
    "text": "Am generally a fearful person."
  },
  {
    "id": "cat_pd_144",
    "sfId": 144,
    "catId": 1580,
    "scale": "Unusual Experiences",
    "key": "+",
    "text": "Have had the feeling that I was someone else."
  },
  {
    "id": "cat_pd_145",
    "sfId": 145,
    "catId": 1466,
    "scale": "Domineering",
    "key": "+",
    "text": "Have a strong need for power."
  },
  {
    "id": "cat_pd_146",
    "sfId": 146,
    "catId": 807,
    "scale": "Perfectionism",
    "key": "+",
    "text": "Demand perfection in others."
  },
  {
    "id": "cat_pd_147",
    "sfId": 147,
    "catId": 299,
    "scale": "Anger",
    "key": "-",
    "text": "Am not easily annoyed."
  },
  {
    "id": "cat_pd_148",
    "sfId": 148,
    "catId": 2768,
    "scale": "Peculiarity",
    "key": "-",
    "text": "Would describe myself as a normal person."
  },
  {
    "id": "cat_pd_149",
    "sfId": 149,
    "catId": 1451,
    "scale": "Anhedonia",
    "key": "-",
    "text": "Have a lot of fun."
  },
  {
    "id": "cat_pd_150",
    "sfId": 150,
    "catId": 2718,
    "scale": "Hostile Aggression",
    "key": "+",
    "text": "Will spread false rumors as a way to hurt others."
  },
  {
    "id": "cat_pd_151",
    "sfId": 151,
    "catId": 2745,
    "scale": "Workaholism",
    "key": "+",
    "text": "Work so hard that my relationships have suffered."
  },
  {
    "id": "cat_pd_152",
    "sfId": 152,
    "catId": 1537,
    "scale": "Emotional Detachment",
    "key": "+",
    "text": "Have difficulty showing affection."
  },
  {
    "id": "cat_pd_153",
    "sfId": 153,
    "catId": 1550,
    "scale": "Manipulativeness",
    "key": "+",
    "text": "Have exploited others for my own gain."
  },
  {
    "id": "cat_pd_154",
    "sfId": 154,
    "catId": 658,
    "scale": "Unusual Beliefs",
    "key": "+",
    "text": "Can control objects with my mind."
  },
  {
    "id": "cat_pd_155",
    "sfId": 155,
    "catId": 1616,
    "scale": "Health Anxiety",
    "key": "+",
    "text": "Have medical problems that my doctors don't understand."
  },
  {
    "id": "cat_pd_156",
    "sfId": 156,
    "catId": 1459,
    "scale": "Norm Violation",
    "key": "+",
    "text": "Have a rebellious side that gets me into trouble."
  },
  {
    "id": "cat_pd_157",
    "sfId": 157,
    "catId": 868,
    "scale": "Social Withdrawal",
    "key": "+",
    "text": "Do not feel close to people."
  },
  {
    "id": "cat_pd_158",
    "sfId": 158,
    "catId": 1454,
    "scale": "Rudeness",
    "key": "+",
    "text": "Have a mouth that gets me into trouble."
  },
  {
    "id": "cat_pd_159",
    "sfId": 159,
    "catId": 173,
    "scale": "Rigidity",
    "key": "+",
    "text": "Am convinced that my way is the best way."
  },
  {
    "id": "cat_pd_160",
    "sfId": 160,
    "catId": 2200,
    "scale": "Risk Taking",
    "key": "-",
    "text": "Prefer safety over risk."
  },
  {
    "id": "cat_pd_161",
    "sfId": 161,
    "catId": 365,
    "scale": "Relationship Insecurity",
    "key": "+",
    "text": "Am paralyzed by a fear of rejection."
  },
  {
    "id": "cat_pd_162",
    "sfId": 162,
    "catId": 1279,
    "scale": "Non-Perseverance",
    "key": "-",
    "text": "Finish what I start."
  },
  {
    "id": "cat_pd_163",
    "sfId": 163,
    "catId": 2342,
    "scale": "Romantic Disinterest",
    "key": "+",
    "text": "See little need for romance in my life."
  },
  {
    "id": "cat_pd_164",
    "sfId": 164,
    "catId": 511,
    "scale": "Irresponsibility",
    "key": "+",
    "text": "Avoid responsibilities."
  },
  {
    "id": "cat_pd_165",
    "sfId": 165,
    "catId": 1938,
    "scale": "Depressiveness",
    "key": "-",
    "text": "Look at the bright side of life."
  },
  {
    "id": "cat_pd_166",
    "sfId": 166,
    "catId": 1998,
    "scale": "Non-Planfulness",
    "key": "-",
    "text": "Make careful choices."
  },
  {
    "id": "cat_pd_167",
    "sfId": 167,
    "catId": 682,
    "scale": "Affective Lability",
    "key": "-",
    "text": "Can remain cool-headed when stressed out."
  },
  {
    "id": "cat_pd_168",
    "sfId": 168,
    "catId": 371,
    "scale": "Mistrust",
    "key": "-",
    "text": "Am pretty trusting of others' motives."
  },
  {
    "id": "cat_pd_169",
    "sfId": 169,
    "catId": 921,
    "scale": "Exhibitionism",
    "key": "-",
    "text": "Don't enjoy being in the spotlight."
  },
  {
    "id": "cat_pd_170",
    "sfId": 170,
    "catId": 2046,
    "scale": "Submissiveness",
    "key": "+",
    "text": "Need others to help run my life"
  },
  {
    "id": "cat_pd_171",
    "sfId": 171,
    "catId": 552,
    "scale": "Rigidity",
    "key": "+",
    "text": "Believe strongly that the world would be a much better place if I had my way."
  },
  {
    "id": "cat_pd_172",
    "sfId": 172,
    "catId": 280,
    "scale": "Callousness",
    "key": "+",
    "text": "Am not a sympathetic person."
  },
  {
    "id": "cat_pd_173",
    "sfId": 173,
    "catId": 2416,
    "scale": "Fantasy Proneness",
    "key": "+",
    "text": "Sometimes have extremely vivid pictures in my head."
  },
  {
    "id": "cat_pd_174",
    "sfId": 174,
    "catId": 569,
    "scale": "Grandiosity",
    "key": "+",
    "text": "Believe that I am always right."
  },
  {
    "id": "cat_pd_175",
    "sfId": 175,
    "catId": 1022,
    "scale": "Cognitive Problems",
    "key": "+",
    "text": "Easily lose my train of thought."
  },
  {
    "id": "cat_pd_176",
    "sfId": 176,
    "catId": 204,
    "scale": "Anxiousness",
    "key": "+",
    "text": "Am easily startled."
  },
  {
    "id": "cat_pd_177",
    "sfId": 177,
    "catId": 2426,
    "scale": "Unusual Experiences",
    "key": "+",
    "text": "Sometimes think the TV is talking directly to me."
  },
  {
    "id": "cat_pd_178",
    "sfId": 178,
    "catId": 251,
    "scale": "Domineering",
    "key": "+",
    "text": "Am known as a controlling person."
  },
  {
    "id": "cat_pd_179",
    "sfId": 179,
    "catId": 2456,
    "scale": "Perfectionism",
    "key": "+",
    "text": "Strive in every way possible to be flawless."
  },
  {
    "id": "cat_pd_180",
    "sfId": 180,
    "catId": 998,
    "scale": "Anger",
    "key": "-",
    "text": "Don't let little things anger me."
  },
  {
    "id": "cat_pd_181",
    "sfId": 181,
    "catId": 140,
    "scale": "Anhedonia",
    "key": "-",
    "text": "Am an energetic person."
  },
  {
    "id": "cat_pd_182",
    "sfId": 182,
    "catId": 393,
    "scale": "Hostile Aggression",
    "key": "+",
    "text": "Am ready to hit someone when I get angry."
  },
  {
    "id": "cat_pd_183",
    "sfId": 183,
    "catId": 2240,
    "scale": "Workaholism",
    "key": "+",
    "text": "Push myself very hard to succeed."
  },
  {
    "id": "cat_pd_184",
    "sfId": 184,
    "catId": 108,
    "scale": "Emotional Detachment",
    "key": "-",
    "text": "Am able to describe my feelings easily."
  },
  {
    "id": "cat_pd_185",
    "sfId": 185,
    "catId": 144,
    "scale": "Manipulativeness",
    "key": "-",
    "text": "Am an honest person."
  },
  {
    "id": "cat_pd_186",
    "sfId": 186,
    "catId": 2619,
    "scale": "Unusual Beliefs",
    "key": "+",
    "text": "Use magic to ward off bad thoughts about me."
  },
  {
    "id": "cat_pd_187",
    "sfId": 187,
    "catId": 2751,
    "scale": "Health Anxiety",
    "key": "+",
    "text": "Worry about my health."
  },
  {
    "id": "cat_pd_188",
    "sfId": 188,
    "catId": 1415,
    "scale": "Norm Violation",
    "key": "+",
    "text": "Got in trouble a lot at school."
  },
  {
    "id": "cat_pd_189",
    "sfId": 189,
    "catId": 1241,
    "scale": "Social Withdrawal",
    "key": "+",
    "text": "Find it difficult to approach others."
  },
  {
    "id": "cat_pd_190",
    "sfId": 190,
    "catId": 1460,
    "scale": "Rudeness",
    "key": "+",
    "text": "Have a reputation for asking inappropriate questions."
  },
  {
    "id": "cat_pd_191",
    "sfId": 191,
    "catId": 245,
    "scale": "Rigidity",
    "key": "+",
    "text": "Am inflexible when I think I'm right."
  },
  {
    "id": "cat_pd_192",
    "sfId": 192,
    "catId": 400,
    "scale": "Relationship Insecurity",
    "key": "-",
    "text": "Am secure in my relationships."
  },
  {
    "id": "cat_pd_193",
    "sfId": 193,
    "catId": 382,
    "scale": "Non-Perseverance",
    "key": "+",
    "text": "Am quick to quit when the going gets tough."
  },
  {
    "id": "cat_pd_194",
    "sfId": 194,
    "catId": 1968,
    "scale": "Romantic Disinterest",
    "key": "-",
    "text": "Love the feeling of being intimately close with someone."
  },
  {
    "id": "cat_pd_195",
    "sfId": 195,
    "catId": 734,
    "scale": "Irresponsibility",
    "key": "+",
    "text": "Cannot be counted on to get things done."
  },
  {
    "id": "cat_pd_196",
    "sfId": 196,
    "catId": 2268,
    "scale": "Depressiveness",
    "key": "-",
    "text": "Rarely feel depressed."
  },
  {
    "id": "cat_pd_197",
    "sfId": 197,
    "catId": 2205,
    "scale": "Non-Planfulness",
    "key": "+",
    "text": "Prefer to 'live in the moment' rather than plan things out."
  },
  {
    "id": "cat_pd_198",
    "sfId": 198,
    "catId": 243,
    "scale": "Callousness",
    "key": "+",
    "text": "Am indifferent to the feelings of others."
  },
  {
    "id": "cat_pd_199",
    "sfId": 199,
    "catId": 2572,
    "scale": "Grandiosity",
    "key": "+",
    "text": "Treat people as inferiors."
  },
  {
    "id": "cat_pd_200",
    "sfId": 200,
    "catId": 1442,
    "scale": "Cognitive Problems",
    "key": "-",
    "text": "Have a good memory for things I've done throughout the day."
  },
  {
    "id": "cat_pd_201",
    "sfId": 201,
    "catId": 2289,
    "scale": "Anxiousness",
    "key": "-",
    "text": "Rarely worry."
  },
  {
    "id": "cat_pd_202",
    "sfId": 202,
    "catId": 1914,
    "scale": "Hostile Aggression",
    "key": "+",
    "text": "Like to start fights."
  },
  {
    "id": "cat_pd_203",
    "sfId": 203,
    "catId": 209,
    "scale": "Emotional Detachment",
    "key": "+",
    "text": "Am emotionally reserved."
  },
  {
    "id": "cat_pd_204",
    "sfId": 204,
    "catId": 681,
    "scale": "Unusual Beliefs",
    "key": "+",
    "text": "Can predict the outcome of events."
  },
  {
    "id": "cat_pd_205",
    "sfId": 205,
    "catId": 2547,
    "scale": "Health Anxiety",
    "key": "-",
    "text": "Think that I am in good medical condition."
  },
  {
    "id": "cat_pd_206",
    "sfId": 206,
    "catId": 1541,
    "scale": "Norm Violation",
    "key": "+",
    "text": "Have done many things for which I could have been (or was) arrested."
  },
  {
    "id": "cat_pd_207",
    "sfId": 207,
    "catId": 1242,
    "scale": "Rigidity",
    "key": "+",
    "text": "Find it difficult to compromise in policy debates."
  },
  {
    "id": "cat_pd_208",
    "sfId": 208,
    "catId": 1319,
    "scale": "Relationship Insecurity",
    "key": "-",
    "text": "Generally trust my partners to be faithful to me."
  },
  {
    "id": "cat_pd_209",
    "sfId": 209,
    "catId": 275,
    "scale": "Irresponsibility",
    "key": "+",
    "text": "Am not a dependable person."
  },
  {
    "id": "cat_pd_210",
    "sfId": 210,
    "catId": 1298,
    "scale": "Cognitive Problems",
    "key": "-",
    "text": "Formulate ideas clearly."
  },
  {
    "id": "cat_pd_211",
    "sfId": 211,
    "catId": 1031,
    "scale": "Hostile Aggression",
    "key": "+",
    "text": "Enjoy a good brawl."
  },
  {
    "id": "cat_pd_212",
    "sfId": 212,
    "catId": 595,
    "scale": "Rigidity",
    "key": "+",
    "text": "Believe that most questions have one right answer."
  },
  {
    "id": "cat_pd_213",
    "sfId": 213,
    "catId": 1594,
    "scale": "Self Harm",
    "key": "+",
    "text": "I have intentionally done myself physical harm."
  },
  {
    "id": "cat_pd_214",
    "sfId": 214,
    "catId": 2855,
    "scale": "Rudeness",
    "key": "+",
    "text": "I am known for saying offensive things."
  },
  {
    "id": "cat_pd_215",
    "sfId": 215,
    "catId": 1112,
    "scale": "Unusual Experiences",
    "key": "+",
    "text": "I feel as if my body, or a part of it, has disappeared."
  },
  {
    "id": "cat_pd_216",
    "sfId": 216,
    "catId": 1643,
    "scale": "Self Harm",
    "key": "+",
    "text": "I have no will to live."
  }
];
export const reliability = {
  "Affective Lability": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.86,
    "communityN": 1269,
    "patientN": 628
  },
  "Anger": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.85,
    "communityN": 1269,
    "patientN": 628
  },
  "Anhedonia": {
    "communityAlpha": 0.84,
    "patientAlpha": 0.89,
    "communityN": 1269,
    "patientN": 628
  },
  "Anxiousness": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.85,
    "communityN": 1269,
    "patientN": 628
  },
  "Callousness": {
    "communityAlpha": 0.85,
    "patientAlpha": 0.83,
    "communityN": 1269,
    "patientN": 628
  },
  "Cognitive Problems": {
    "communityAlpha": 0.82,
    "patientAlpha": 0.88,
    "communityN": 1269,
    "patientN": 628
  },
  "Depressiveness": {
    "communityAlpha": 0.88,
    "patientAlpha": 0.88,
    "communityN": 1269,
    "patientN": 628
  },
  "Domineering": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.84,
    "communityN": 1269,
    "patientN": 628
  },
  "Emotional Detachment": {
    "communityAlpha": 0.82,
    "patientAlpha": 0.86,
    "communityN": 1269,
    "patientN": 628
  },
  "Exhibitionism": {
    "communityAlpha": 0.82,
    "patientAlpha": 0.83,
    "communityN": 1269,
    "patientN": 628
  },
  "Fantasy Proneness": {
    "communityAlpha": 0.82,
    "patientAlpha": 0.83,
    "communityN": 1269,
    "patientN": 628
  },
  "Grandiosity": {
    "communityAlpha": 0.85,
    "patientAlpha": 0.81,
    "communityN": 1269,
    "patientN": 628
  },
  "Health Anxiety": {
    "communityAlpha": 0.84,
    "patientAlpha": 0.84,
    "communityN": 1269,
    "patientN": 628
  },
  "Hostile Aggression": {
    "communityAlpha": 0.82,
    "patientAlpha": 0.87,
    "communityN": 1269,
    "patientN": 628
  },
  "Irresponsibility": {
    "communityAlpha": 0.82,
    "patientAlpha": 0.85,
    "communityN": 1269,
    "patientN": 628
  },
  "Manipulativeness": {
    "communityAlpha": 0.88,
    "patientAlpha": 0.85,
    "communityN": 1269,
    "patientN": 628
  },
  "Mistrust": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.88,
    "communityN": 1269,
    "patientN": 628
  },
  "Non-Perseverance": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.88,
    "communityN": 1269,
    "patientN": 628
  },
  "Non-Planfulness": {
    "communityAlpha": 0.82,
    "patientAlpha": 0.84,
    "communityN": 1269,
    "patientN": 628
  },
  "Norm Violation": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.84,
    "communityN": 1269,
    "patientN": 628
  },
  "Peculiarity": {
    "communityAlpha": 0.86,
    "patientAlpha": 0.82,
    "communityN": 1269,
    "patientN": 628
  },
  "Perfectionism": {
    "communityAlpha": 0.81,
    "patientAlpha": 0.85,
    "communityN": 1269,
    "patientN": 628
  },
  "Relationship Insecurity": {
    "communityAlpha": 0.84,
    "patientAlpha": 0.83,
    "communityN": 1269,
    "patientN": 628
  },
  "Rigidity": {
    "communityAlpha": 0.77,
    "patientAlpha": 0.8,
    "communityN": 1269,
    "patientN": 628
  },
  "Risk Taking": {
    "communityAlpha": 0.84,
    "patientAlpha": 0.84,
    "communityN": 1269,
    "patientN": 628
  },
  "Romantic Disinterest": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.89,
    "communityN": 1269,
    "patientN": 628
  },
  "Rudeness": {
    "communityAlpha": 0.81,
    "patientAlpha": 0.8,
    "communityN": 1269,
    "patientN": 628
  },
  "Self Harm": {
    "communityAlpha": 0.87,
    "patientAlpha": 0.86,
    "communityN": 1269,
    "patientN": 628
  },
  "Social Withdrawal": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.87,
    "communityN": 1269,
    "patientN": 628
  },
  "Submissiveness": {
    "communityAlpha": 0.81,
    "patientAlpha": 0.85,
    "communityN": 1269,
    "patientN": 628
  },
  "Unusual Beliefs": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.84,
    "communityN": 1269,
    "patientN": 628
  },
  "Unusual Experiences": {
    "communityAlpha": 0.84,
    "patientAlpha": 0.82,
    "communityN": 1269,
    "patientN": 628
  },
  "Workaholism": {
    "communityAlpha": 0.83,
    "patientAlpha": 0.85,
    "communityN": 1269,
    "patientN": 628
  }
};
export const infrequencyItems = [
 { id: "validity_v1_01", validity: true, text: "I was born on February 30th.", page: 2 },
 { id: "validity_v1_02", validity: true, text: "A standard calendar year contains thirteen months named January.", page: 5 },
 { id: "validity_v1_03", validity: true, text: "There are eight days in a standard seven-day week.", page: 8 },
 { id: "validity_v1_04", validity: true, text: "I have never been younger than my current age.", page: 11 },
] as const;
export const pages = Array.from({ length: 12 }, (_, index) => {
 const page: (TraitItem | typeof infrequencyItems[number])[] = traitItems.slice(index * 18, (index + 1) * 18);
 const check = infrequencyItems.find(item => item.page === index + 1);
 if (check) page.splice(9, 0, check);
 return page;
});
export const orderedItems = pages.flat();
export const pairs: readonly Pair[] = [
  {
    "a": "cat_pd_001",
    "b": "cat_pd_067",
    "reverseA": false,
    "reverseB": false
  },
  {
    "a": "cat_pd_080",
    "b": "cat_pd_147",
    "reverseA": false,
    "reverseB": true
  },
  {
    "a": "cat_pd_010",
    "b": "cat_pd_110",
    "reverseA": false,
    "reverseB": false
  },
  {
    "a": "cat_pd_005",
    "b": "cat_pd_038",
    "reverseA": true,
    "reverseB": false
  },
  {
    "a": "cat_pd_119",
    "b": "cat_pd_184",
    "reverseA": false,
    "reverseB": true
  },
  {
    "a": "cat_pd_003",
    "b": "cat_pd_169",
    "reverseA": false,
    "reverseB": true
  },
  {
    "a": "cat_pd_008",
    "b": "cat_pd_041",
    "reverseA": false,
    "reverseB": false
  },
  {
    "a": "cat_pd_033",
    "b": "cat_pd_099",
    "reverseA": false,
    "reverseB": false
  }
];
