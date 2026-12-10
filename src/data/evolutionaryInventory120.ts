// Original educational items; hypothetical reference parameters, not validated norms.
export type AssessmentSection = "personality" | "distress" | "validity";
export type PersonalityScaleId = "aloof" | "reticent" | "pessimistic" | "accommodating" | "expressive" | "ebullient" | "self_assured" | "autonomous" | "dominant" | "conscientious" | "oppositional" | "self_sacrificing" | "unconventional" | "volatile" | "vigilant";
export type DistressScaleId = "anxiety" | "depression" | "trauma_stress" | "impulsive_coping";
export type ValidityScaleId = "inconsistency" | "impression_mgmt" | "infrequency";
export type ScaleId = PersonalityScaleId | DistressScaleId | ValidityScaleId;
export interface InventoryItem { id: string; section: AssessmentSection; scale: ScaleId; reverse: boolean; pairWith?: string; text: string; }
export interface ScaleDefinition { id: ScaleId; section: AssessmentSection; label: string; shortLabel: string; itemCount: number; normMean: number | null; normSd: number | null; }
export const INVENTORY_VERSION = "evolutionary-v1";
export const METHODOLOGY = "Conceptualized around evolutionary personality polarity theory using public-domain IPIP and DSM-5 trait constructs. Not affiliated with or endorsed by Pearson Assessments. Educational self-discovery tool, not a clinical diagnosis.";
export const REFERENCE_LIMITATION = "Original items and hypothetical reference parameters; no empirical population norms or validated clinical thresholds.";
export const LIKERT_OPTIONS = [
  {
    "value": 1,
    "label": "Strongly Disagree"
  },
  {
    "value": 2,
    "label": "Disagree"
  },
  {
    "value": 3,
    "label": "Neutral"
  },
  {
    "value": 4,
    "label": "Agree"
  },
  {
    "value": 5,
    "label": "Strongly Agree"
  }
] as const;
export const SCALE_DEFINITIONS: Record<ScaleId, ScaleDefinition> = {
  "aloof": {
    "id": "aloof",
    "section": "personality",
    "label": "Aloof / Detached Style",
    "shortLabel": "Aloof",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "reticent": {
    "id": "reticent",
    "section": "personality",
    "label": "Reticent / Apprehensive Style",
    "shortLabel": "Reticent",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "pessimistic": {
    "id": "pessimistic",
    "section": "personality",
    "label": "Pessimistic / Brooding Style",
    "shortLabel": "Pessimistic",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "accommodating": {
    "id": "accommodating",
    "section": "personality",
    "label": "Accommodating / Deferential Style",
    "shortLabel": "Accommodating",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "expressive": {
    "id": "expressive",
    "section": "personality",
    "label": "Expressive / Approval-Seeking Style",
    "shortLabel": "Expressive",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "ebullient": {
    "id": "ebullient",
    "section": "personality",
    "label": "Ebullient / High-Drive Style",
    "shortLabel": "Ebullient",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "self_assured": {
    "id": "self_assured",
    "section": "personality",
    "label": "Self-Assured / Status-Focused Style",
    "shortLabel": "Self-Assured",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "autonomous": {
    "id": "autonomous",
    "section": "personality",
    "label": "Autonomous / Rule-Challenging Style",
    "shortLabel": "Autonomous",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "dominant": {
    "id": "dominant",
    "section": "personality",
    "label": "Dominant / Combative Style",
    "shortLabel": "Dominant",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "conscientious": {
    "id": "conscientious",
    "section": "personality",
    "label": "Conscientious / Order-Driven Style",
    "shortLabel": "Conscientious",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "oppositional": {
    "id": "oppositional",
    "section": "personality",
    "label": "Oppositional / Resentful Style",
    "shortLabel": "Oppositional",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "self_sacrificing": {
    "id": "self_sacrificing",
    "section": "personality",
    "label": "Self-Sacrificing / Martyr Style",
    "shortLabel": "Self-Sacrificing",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "unconventional": {
    "id": "unconventional",
    "section": "personality",
    "label": "Unconventional / Perceptual Style",
    "shortLabel": "Unconventional",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "volatile": {
    "id": "volatile",
    "section": "personality",
    "label": "Volatile / Dysregulated Style",
    "shortLabel": "Volatile",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "vigilant": {
    "id": "vigilant",
    "section": "personality",
    "label": "Vigilant / Guarded Style",
    "shortLabel": "Vigilant",
    "itemCount": 5,
    "normMean": 13.5,
    "normSd": 4.2
  },
  "anxiety": {
    "id": "anxiety",
    "section": "distress",
    "label": "Somatic & Generalized Anxiety",
    "shortLabel": "Somatic & Generalized Anxiety",
    "itemCount": 6,
    "normMean": 16.2,
    "normSd": 5.040000000000001
  },
  "depression": {
    "id": "depression",
    "section": "distress",
    "label": "Depressive & Anhedonic Distress",
    "shortLabel": "Depressive & Anhedonic Distress",
    "itemCount": 6,
    "normMean": 16.2,
    "normSd": 5.040000000000001
  },
  "trauma_stress": {
    "id": "trauma_stress",
    "section": "distress",
    "label": "Post-Traumatic & Hyperarousal Stress",
    "shortLabel": "Post-Traumatic & Hyperarousal Stress",
    "itemCount": 7,
    "normMean": 18.9,
    "normSd": 5.880000000000001
  },
  "impulsive_coping": {
    "id": "impulsive_coping",
    "section": "distress",
    "label": "Impulsive & Compulsive Coping",
    "shortLabel": "Impulsive & Compulsive Coping",
    "itemCount": 6,
    "normMean": 16.2,
    "normSd": 5.040000000000001
  },
  "inconsistency": {
    "id": "inconsistency",
    "section": "validity",
    "label": "Response Inconsistency Index",
    "shortLabel": "Response Inconsistency Index",
    "itemCount": 6,
    "normMean": null,
    "normSd": null
  },
  "impression_mgmt": {
    "id": "impression_mgmt",
    "section": "validity",
    "label": "Virtuous Impression Management",
    "shortLabel": "Virtuous Impression Management",
    "itemCount": 8,
    "normMean": null,
    "normSd": null
  },
  "infrequency": {
    "id": "infrequency",
    "section": "validity",
    "label": "Careless Responding Infrequency",
    "shortLabel": "Careless Responding Infrequency",
    "itemCount": 6,
    "normMean": null,
    "normSd": null
  }
};
export const EVOLUTIONARY_INVENTORY_ITEMS: InventoryItem[] = [
  {
    "id": "A01",
    "section": "personality",
    "scale": "aloof",
    "reverse": false,
    "text": "I prefer spending free time alone rather than socializing."
  },
  {
    "id": "A02",
    "section": "personality",
    "scale": "aloof",
    "reverse": false,
    "text": "I rarely seek emotionally close relationships."
  },
  {
    "id": "A03",
    "section": "personality",
    "scale": "aloof",
    "reverse": false,
    "text": "I often feel distant even among friends."
  },
  {
    "id": "A04",
    "section": "personality",
    "scale": "aloof",
    "reverse": true,
    "text": "I actively seek opportunities for emotional closeness."
  },
  {
    "id": "A05",
    "section": "personality",
    "scale": "aloof",
    "reverse": false,
    "text": "I seldom feel drawn to sharing personal experiences."
  },
  {
    "id": "A06",
    "section": "personality",
    "scale": "reticent",
    "reverse": false,
    "text": "I hold back socially because I fear rejection."
  },
  {
    "id": "A07",
    "section": "personality",
    "scale": "reticent",
    "reverse": false,
    "text": "I hesitate to get close until I feel accepted."
  },
  {
    "id": "A08",
    "section": "personality",
    "scale": "reticent",
    "reverse": false,
    "text": "Meeting unfamiliar people makes me self-conscious."
  },
  {
    "id": "A09",
    "section": "personality",
    "scale": "reticent",
    "reverse": true,
    "text": "I comfortably speak up in unfamiliar groups."
  },
  {
    "id": "A10",
    "section": "personality",
    "scale": "reticent",
    "reverse": false,
    "text": "Fear of embarrassment keeps me from opportunities."
  },
  {
    "id": "A11",
    "section": "personality",
    "scale": "pessimistic",
    "reverse": false,
    "text": "I anticipate unfavorable outcomes even when things are going well."
  },
  {
    "id": "A12",
    "section": "personality",
    "scale": "pessimistic",
    "reverse": false,
    "text": "I tend to dwell on disappointments."
  },
  {
    "id": "A13",
    "section": "personality",
    "scale": "pessimistic",
    "reverse": false,
    "text": "Regrets occupy my thoughts for a long time."
  },
  {
    "id": "A14",
    "section": "personality",
    "scale": "pessimistic",
    "reverse": true,
    "text": "I usually expect future opportunities to work out."
  },
  {
    "id": "A15",
    "section": "personality",
    "scale": "pessimistic",
    "reverse": false,
    "text": "I readily notice drawbacks in promising situations."
  },
  {
    "id": "A16",
    "section": "personality",
    "scale": "accommodating",
    "reverse": false,
    "text": "I struggle to make everyday decisions without reassurance."
  },
  {
    "id": "A17",
    "section": "personality",
    "scale": "accommodating",
    "reverse": false,
    "text": "I defer to others to avoid upsetting them."
  },
  {
    "id": "A18",
    "section": "personality",
    "scale": "accommodating",
    "reverse": false,
    "text": "Handling major responsibilities alone makes me uneasy."
  },
  {
    "id": "A19",
    "section": "personality",
    "scale": "accommodating",
    "reverse": true,
    "text": "I trust my own judgment when making choices."
  },
  {
    "id": "A20",
    "section": "personality",
    "scale": "accommodating",
    "reverse": false,
    "text": "I worry about losing the support I depend on."
  },
  {
    "id": "A21",
    "section": "personality",
    "scale": "expressive",
    "reverse": false,
    "text": "I enjoy being the center of attention in social settings."
  },
  {
    "id": "A22",
    "section": "personality",
    "scale": "expressive",
    "reverse": false,
    "text": "I express feelings in a dramatic manner."
  },
  {
    "id": "A23",
    "section": "personality",
    "scale": "expressive",
    "reverse": false,
    "text": "I become restless when my contributions go unnoticed."
  },
  {
    "id": "A24",
    "section": "personality",
    "scale": "expressive",
    "reverse": true,
    "text": "I am comfortable remaining in the background."
  },
  {
    "id": "A25",
    "section": "personality",
    "scale": "expressive",
    "reverse": false,
    "text": "I seek visible signs that others appreciate me."
  },
  {
    "id": "A26",
    "section": "personality",
    "scale": "ebullient",
    "reverse": false,
    "text": "I usually operate at a fast pace."
  },
  {
    "id": "A27",
    "section": "personality",
    "scale": "ebullient",
    "reverse": false,
    "text": "I approach new projects with intense enthusiasm."
  },
  {
    "id": "A28",
    "section": "personality",
    "scale": "ebullient",
    "reverse": false,
    "text": "I seek activities that keep me energized."
  },
  {
    "id": "A29",
    "section": "personality",
    "scale": "ebullient",
    "reverse": true,
    "text": "I prefer a leisurely pace to constant activity."
  },
  {
    "id": "A30",
    "section": "personality",
    "scale": "ebullient",
    "reverse": false,
    "text": "I quickly renew my efforts after setbacks."
  },
  {
    "id": "A31",
    "section": "personality",
    "scale": "self_assured",
    "reverse": false,
    "text": "I regard my abilities as exceptional."
  },
  {
    "id": "A32",
    "section": "personality",
    "scale": "self_assured",
    "reverse": false,
    "text": "I expect recognition for my achievements."
  },
  {
    "id": "A33",
    "section": "personality",
    "scale": "self_assured",
    "reverse": false,
    "text": "Status and influence strongly motivate me."
  },
  {
    "id": "A34",
    "section": "personality",
    "scale": "self_assured",
    "reverse": true,
    "text": "I consider my needs no more important than others' needs."
  },
  {
    "id": "A35",
    "section": "personality",
    "scale": "self_assured",
    "reverse": false,
    "text": "I resent having my contributions overlooked."
  },
  {
    "id": "A36",
    "section": "personality",
    "scale": "autonomous",
    "reverse": false,
    "text": "I bend rules that interfere with my goals."
  },
  {
    "id": "A37",
    "section": "personality",
    "scale": "autonomous",
    "reverse": false,
    "text": "I sometimes distort the truth to advance my interests."
  },
  {
    "id": "A38",
    "section": "personality",
    "scale": "autonomous",
    "reverse": false,
    "text": "I put personal freedom ahead of obligations."
  },
  {
    "id": "A39",
    "section": "personality",
    "scale": "autonomous",
    "reverse": true,
    "text": "I honor commitments even when inconvenient."
  },
  {
    "id": "A40",
    "section": "personality",
    "scale": "autonomous",
    "reverse": false,
    "text": "I prioritize my interests despite inconvenience to others."
  },
  {
    "id": "A41",
    "section": "personality",
    "scale": "dominant",
    "reverse": false,
    "text": "I use intimidation to avoid being pushed around."
  },
  {
    "id": "A42",
    "section": "personality",
    "scale": "dominant",
    "reverse": false,
    "text": "I have little patience for people I consider weak."
  },
  {
    "id": "A43",
    "section": "personality",
    "scale": "dominant",
    "reverse": false,
    "text": "I respond harshly when challenged."
  },
  {
    "id": "A44",
    "section": "personality",
    "scale": "dominant",
    "reverse": true,
    "text": "I try to resolve disagreements without humiliating anyone."
  },
  {
    "id": "A45",
    "section": "personality",
    "scale": "dominant",
    "reverse": false,
    "text": "Winning confrontations feels rewarding to me."
  },
  {
    "id": "A46",
    "section": "personality",
    "scale": "conscientious",
    "reverse": false,
    "text": "I insist on getting details right even when it takes extra time."
  },
  {
    "id": "A47",
    "section": "personality",
    "scale": "conscientious",
    "reverse": false,
    "text": "Disorganized plans make me uncomfortable."
  },
  {
    "id": "A48",
    "section": "personality",
    "scale": "conscientious",
    "reverse": false,
    "text": "I hold myself to strict standards."
  },
  {
    "id": "A49",
    "section": "personality",
    "scale": "conscientious",
    "reverse": true,
    "text": "I can leave minor imperfections without distress."
  },
  {
    "id": "A50",
    "section": "personality",
    "scale": "conscientious",
    "reverse": false,
    "text": "I repeatedly check work to prevent errors."
  },
  {
    "id": "A51",
    "section": "personality",
    "scale": "oppositional",
    "reverse": false,
    "text": "I resent being told what to do."
  },
  {
    "id": "A52",
    "section": "personality",
    "scale": "oppositional",
    "reverse": false,
    "text": "I often feel others receive unfair advantages."
  },
  {
    "id": "A53",
    "section": "personality",
    "scale": "oppositional",
    "reverse": false,
    "text": "I delay cooperation when I resent a request."
  },
  {
    "id": "A54",
    "section": "personality",
    "scale": "oppositional",
    "reverse": true,
    "text": "I cooperate constructively even when I disagree."
  },
  {
    "id": "A55",
    "section": "personality",
    "scale": "oppositional",
    "reverse": false,
    "text": "I become cynical when expectations are frustrated."
  },
  {
    "id": "A56",
    "section": "personality",
    "scale": "self_sacrificing",
    "reverse": false,
    "text": "I put others' needs ahead of my well-being even at personal cost."
  },
  {
    "id": "A57",
    "section": "personality",
    "scale": "self_sacrificing",
    "reverse": false,
    "text": "I blame myself when relationships go wrong."
  },
  {
    "id": "A58",
    "section": "personality",
    "scale": "self_sacrificing",
    "reverse": false,
    "text": "I tolerate unfair treatment rather than assert my needs."
  },
  {
    "id": "A59",
    "section": "personality",
    "scale": "self_sacrificing",
    "reverse": true,
    "text": "I maintain boundaries when others ask too much."
  },
  {
    "id": "A60",
    "section": "personality",
    "scale": "self_sacrificing",
    "reverse": false,
    "text": "I feel uncomfortable receiving care from others."
  },
  {
    "id": "A61",
    "section": "personality",
    "scale": "unconventional",
    "reverse": false,
    "text": "Others describe my ideas as eccentric."
  },
  {
    "id": "A62",
    "section": "personality",
    "scale": "unconventional",
    "reverse": false,
    "text": "I notice possible connections between seemingly unrelated events."
  },
  {
    "id": "A63",
    "section": "personality",
    "scale": "unconventional",
    "reverse": false,
    "text": "My thoughts often take unusual associative paths."
  },
  {
    "id": "A64",
    "section": "personality",
    "scale": "unconventional",
    "reverse": true,
    "text": "I favor conventional explanations over unusual ones."
  },
  {
    "id": "A65",
    "section": "personality",
    "scale": "unconventional",
    "reverse": false,
    "text": "I express ideas in ways others find difficult to follow."
  },
  {
    "id": "A66",
    "section": "personality",
    "scale": "volatile",
    "reverse": false,
    "text": "My emotions can change intensely within a short period."
  },
  {
    "id": "A67",
    "section": "personality",
    "scale": "volatile",
    "reverse": false,
    "text": "When overwhelmed I act in ways I later regret."
  },
  {
    "id": "A68",
    "section": "personality",
    "scale": "volatile",
    "reverse": false,
    "text": "My close relationships alternate between closeness and conflict."
  },
  {
    "id": "A69",
    "section": "personality",
    "scale": "volatile",
    "reverse": true,
    "text": "My emotions remain steady under pressure."
  },
  {
    "id": "A70",
    "section": "personality",
    "scale": "volatile",
    "reverse": false,
    "text": "My sense of identity changes substantially across situations."
  },
  {
    "id": "A71",
    "section": "personality",
    "scale": "vigilant",
    "reverse": false,
    "text": "I stay guarded because I suspect others have hidden motives."
  },
  {
    "id": "A72",
    "section": "personality",
    "scale": "vigilant",
    "reverse": false,
    "text": "I hesitate to share details that might be used against me."
  },
  {
    "id": "A73",
    "section": "personality",
    "scale": "vigilant",
    "reverse": false,
    "text": "I readily notice possible disrespect."
  },
  {
    "id": "A74",
    "section": "personality",
    "scale": "vigilant",
    "reverse": true,
    "text": "I generally assume others mean well."
  },
  {
    "id": "A75",
    "section": "personality",
    "scale": "vigilant",
    "reverse": false,
    "text": "I find it difficult to rebuild trust after betrayal."
  },
  {
    "id": "B01",
    "section": "distress",
    "scale": "anxiety",
    "reverse": false,
    "text": "During the past two weeks, i have felt persistently tense."
  },
  {
    "id": "B02",
    "section": "distress",
    "scale": "anxiety",
    "reverse": false,
    "text": "During the past two weeks, i have struggled to disengage from worries."
  },
  {
    "id": "B03",
    "section": "distress",
    "scale": "anxiety",
    "reverse": false,
    "text": "During the past two weeks, restlessness has interfered with relaxation."
  },
  {
    "id": "B04",
    "section": "distress",
    "scale": "anxiety",
    "reverse": false,
    "text": "During the past two weeks, stress has caused uncomfortable physical tension."
  },
  {
    "id": "B05",
    "section": "distress",
    "scale": "anxiety",
    "reverse": true,
    "text": "During the past two weeks, i have felt at ease in everyday situations."
  },
  {
    "id": "B06",
    "section": "distress",
    "scale": "anxiety",
    "reverse": false,
    "text": "During the past two weeks, i have experienced unexplained feelings of dread."
  },
  {
    "id": "B07",
    "section": "distress",
    "scale": "depression",
    "reverse": false,
    "text": "During the past two weeks, activities I usually enjoy have felt unrewarding."
  },
  {
    "id": "B08",
    "section": "distress",
    "scale": "depression",
    "reverse": false,
    "text": "During the past two weeks, my mood has remained low for much of the day."
  },
  {
    "id": "B09",
    "section": "distress",
    "scale": "depression",
    "reverse": false,
    "text": "During the past two weeks, ordinary tasks have required unusual effort."
  },
  {
    "id": "B10",
    "section": "distress",
    "scale": "depression",
    "reverse": false,
    "text": "During the past two weeks, i have been unusually critical of my own worth."
  },
  {
    "id": "B11",
    "section": "distress",
    "scale": "depression",
    "reverse": false,
    "text": "During the past two weeks, concentrating on routine tasks has been difficult."
  },
  {
    "id": "B12",
    "section": "distress",
    "scale": "depression",
    "reverse": true,
    "text": "During the past two weeks, i have felt hopeful about the days ahead."
  },
  {
    "id": "B13",
    "section": "distress",
    "scale": "trauma_stress",
    "reverse": false,
    "text": "During the past two weeks, unwanted memories of upsetting experiences have interrupted my day."
  },
  {
    "id": "B14",
    "section": "distress",
    "scale": "trauma_stress",
    "reverse": false,
    "text": "During the past two weeks, reminders of painful experiences have caused intense distress."
  },
  {
    "id": "B15",
    "section": "distress",
    "scale": "trauma_stress",
    "reverse": false,
    "text": "During the past two weeks, i have avoided reminders of upsetting experiences."
  },
  {
    "id": "B16",
    "section": "distress",
    "scale": "trauma_stress",
    "reverse": false,
    "text": "During the past two weeks, i have remained alert for possible danger even in familiar settings."
  },
  {
    "id": "B17",
    "section": "distress",
    "scale": "trauma_stress",
    "reverse": false,
    "text": "During the past two weeks, unexpected sounds have startled me strongly."
  },
  {
    "id": "B18",
    "section": "distress",
    "scale": "trauma_stress",
    "reverse": false,
    "text": "During the past two weeks, i have felt emotionally numb."
  },
  {
    "id": "B19",
    "section": "distress",
    "scale": "trauma_stress",
    "reverse": true,
    "text": "During the past two weeks, i have felt grounded and safe in my everyday surroundings."
  },
  {
    "id": "B20",
    "section": "distress",
    "scale": "impulsive_coping",
    "reverse": false,
    "text": "During the past two weeks, i have used substances or habits for relief beyond what I intended."
  },
  {
    "id": "B21",
    "section": "distress",
    "scale": "impulsive_coping",
    "reverse": false,
    "text": "During the past two weeks, my coping habits have interfered with responsibilities."
  },
  {
    "id": "B22",
    "section": "distress",
    "scale": "impulsive_coping",
    "reverse": false,
    "text": "During the past two weeks, i have sought immediate relief despite possible consequences."
  },
  {
    "id": "B23",
    "section": "distress",
    "scale": "impulsive_coping",
    "reverse": false,
    "text": "During the past two weeks, i have taken unnecessary risks to escape discomfort."
  },
  {
    "id": "B24",
    "section": "distress",
    "scale": "impulsive_coping",
    "reverse": true,
    "text": "During the past two weeks, i have been able to stop a coping habit when I intended to."
  },
  {
    "id": "B25",
    "section": "distress",
    "scale": "impulsive_coping",
    "reverse": false,
    "text": "During the past two weeks, i have continued comforting habits despite unwanted consequences."
  },
  {
    "id": "V01",
    "section": "validity",
    "scale": "inconsistency",
    "reverse": false,
    "pairWith": "A01",
    "text": "I prefer to use my leisure time for solitary activities."
  },
  {
    "id": "V02",
    "section": "validity",
    "scale": "inconsistency",
    "reverse": false,
    "pairWith": "A06",
    "text": "Concern about rejection makes me hold back around others."
  },
  {
    "id": "V03",
    "section": "validity",
    "scale": "inconsistency",
    "reverse": false,
    "pairWith": "A16",
    "text": "I find everyday choices difficult without someone reassuring me."
  },
  {
    "id": "V04",
    "section": "validity",
    "scale": "inconsistency",
    "reverse": false,
    "pairWith": "A21",
    "text": "I like having everyone's attention focused on me in social situations."
  },
  {
    "id": "V05",
    "section": "validity",
    "scale": "inconsistency",
    "reverse": false,
    "pairWith": "A46",
    "text": "I prioritize getting details correct even if it slows me down."
  },
  {
    "id": "V06",
    "section": "validity",
    "scale": "inconsistency",
    "reverse": false,
    "pairWith": "A71",
    "text": "I remain cautious around people because I suspect concealed intentions."
  },
  {
    "id": "V07",
    "section": "validity",
    "scale": "impression_mgmt",
    "reverse": false,
    "text": "I have never felt annoyed when denied something I wanted."
  },
  {
    "id": "V08",
    "section": "validity",
    "scale": "impression_mgmt",
    "reverse": false,
    "text": "I am perfectly patient in every disagreement."
  },
  {
    "id": "V09",
    "section": "validity",
    "scale": "impression_mgmt",
    "reverse": false,
    "text": "I have never told even a minor lie."
  },
  {
    "id": "V10",
    "section": "validity",
    "scale": "impression_mgmt",
    "reverse": false,
    "text": "I have never felt jealous of anyone."
  },
  {
    "id": "V11",
    "section": "validity",
    "scale": "impression_mgmt",
    "reverse": false,
    "text": "I always acknowledge every mistake immediately."
  },
  {
    "id": "V12",
    "section": "validity",
    "scale": "impression_mgmt",
    "reverse": false,
    "text": "I have never delayed an obligation unnecessarily."
  },
  {
    "id": "V13",
    "section": "validity",
    "scale": "impression_mgmt",
    "reverse": false,
    "text": "I have never spoken critically about someone in their absence."
  },
  {
    "id": "V14",
    "section": "validity",
    "scale": "impression_mgmt",
    "reverse": false,
    "text": "My self-control is flawless in every situation."
  },
  {
    "id": "V15",
    "section": "validity",
    "scale": "infrequency",
    "reverse": false,
    "text": "Every week contains exactly two days."
  },
  {
    "id": "V16",
    "section": "validity",
    "scale": "infrequency",
    "reverse": false,
    "text": "All whole numbers are smaller than zero."
  },
  {
    "id": "V17",
    "section": "validity",
    "scale": "infrequency",
    "reverse": false,
    "text": "I can remain alive indefinitely without oxygen."
  },
  {
    "id": "V18",
    "section": "validity",
    "scale": "infrequency",
    "reverse": false,
    "text": "Every month contains exactly one hour."
  },
  {
    "id": "V19",
    "section": "validity",
    "scale": "infrequency",
    "reverse": false,
    "text": "A triangle has exactly seven sides."
  },
  {
    "id": "V20",
    "section": "validity",
    "scale": "infrequency",
    "reverse": false,
    "text": "Every day of the week is named Tuesday."
  }
];
export function getOrderedInventoryItems(): InventoryItem[] {
  const paired = EVOLUTIONARY_INVENTORY_ITEMS.filter(item => item.pairWith);
  const anchors = new Set(paired.map(item => item.pairWith));
  const first = EVOLUTIONARY_INVENTORY_ITEMS.filter(item => anchors.has(item.id));
  const rest = EVOLUTIONARY_INVENTORY_ITEMS.filter(item => !anchors.has(item.id) && !item.pairWith);
  let seed = 120216;
  for (let i = rest.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = rest[i]!;
    rest[i] = rest[j]!;
    rest[j] = tmp;
  }
  // Anchor items are within the first 36 positions; paired items are after position 72.
  const order = [...rest];
  first.forEach((item, i) => order.splice(i * 6, 0, item));
  paired.forEach((item, i) => order.splice(72 + i * 7, 0, item));
  return order;
}
