import type { ScoredScaleId, PolarityId } from "./scoreEvolutionaryInventory";

export interface ScaleInterpretation {
  strengths: string;
  blindSpots: string;
  example: string;
}
export const scaleInterpretations: Record<ScoredScaleId, ScaleInterpretation> = {
  "aloof": {
    "strengths": "Independence and quiet concentration",
    "blindSpots": "Others may read limited emotional disclosure as disinterest.",
    "example": "Choosing solitary projects or needing time alone after social contact."
  },
  "reticent": {
    "strengths": "Sensitivity to social cues and thoughtful preparation",
    "blindSpots": "Anticipated rejection may prevent connection even when others are welcoming.",
    "example": "Declining an invitation despite wanting to attend."
  },
  "pessimistic": {
    "strengths": "Anticipating obstacles and considering risks",
    "blindSpots": "Repeatedly revisiting setbacks can obscure evidence of progress.",
    "example": "Focusing on what might go wrong after receiving good news."
  },
  "accommodating": {
    "strengths": "Cooperation and responsiveness to others",
    "blindSpots": "Reassurance seeking can make independent decisions difficult.",
    "example": "Asking several people to approve a routine choice."
  },
  "expressive": {
    "strengths": "Emotional communication and social engagement",
    "blindSpots": "Reliance on recognition may make quieter relationships feel unrewarding.",
    "example": "Seeking feedback when a contribution receives little attention."
  },
  "ebullient": {
    "strengths": "Initiative, enthusiasm and persistence",
    "blindSpots": "A rapid pace may leave insufficient room for rest or others' input.",
    "example": "Starting several projects before finishing existing ones."
  },
  "self_assured": {
    "strengths": "Ambition and willingness to advocate for oneself",
    "blindSpots": "Expectations of recognition may overshadow others' contributions.",
    "example": "Feeling slighted when a team achievement receives shared credit."
  },
  "autonomous": {
    "strengths": "Independent thinking and willingness to question conventions",
    "blindSpots": "Disregarding agreements or truth can undermine trust; independence does not excuse harm.",
    "example": "Changing an agreed plan without consulting those affected."
  },
  "dominant": {
    "strengths": "Decisiveness and willingness to address conflict",
    "blindSpots": "Intimidation or harshness can silence others and damage safety.",
    "example": "Pressing to win a disagreement rather than understand it."
  },
  "conscientious": {
    "strengths": "Careful planning and attention to detail",
    "blindSpots": "Rigid standards can delay completion or strain collaboration.",
    "example": "Repeatedly revising adequate work rather than submitting it."
  },
  "oppositional": {
    "strengths": "Sensitivity to unfair demands and willingness to question authority",
    "blindSpots": "Indirect resistance may leave grievances unresolved.",
    "example": "Delaying a task instead of openly negotiating expectations."
  },
  "self_sacrificing": {
    "strengths": "Generosity and concern for others",
    "blindSpots": "Neglecting personal needs can foster exhaustion or resentment; unfair treatment is not deserved.",
    "example": "Agreeing to help despite needing rest."
  },
  "unconventional": {
    "strengths": "Original associations and creative perspectives",
    "blindSpots": "Unusual interpretations can be difficult to communicate or verify.",
    "example": "Offering an unexpected explanation and checking it against evidence."
  },
  "volatile": {
    "strengths": "Awareness of intense emotional shifts may support reflection",
    "blindSpots": "Rapid reactions can complicate repair and consistent decisions.",
    "example": "Sending a message while upset and later wishing to revise it."
  },
  "vigilant": {
    "strengths": "Attention to boundaries and potential risks",
    "blindSpots": "Assuming concealed motives without evidence can impede trust.",
    "example": "Interpreting an ambiguous comment as criticism before asking for clarification."
  },
  "anxiety": {
    "strengths": "Noticing tension may help identify stressors early",
    "blindSpots": "Persistent worry can narrow attention and make reassurance less effective.",
    "example": "Difficulty relaxing after an ordinary stressful day."
  },
  "depression": {
    "strengths": "Recognizing reduced enjoyment or energy can help identify support needs",
    "blindSpots": "Withdrawal and self-criticism may make connection harder.",
    "example": "Finding familiar activities unusually effortful over the past two weeks."
  },
  "trauma_stress": {
    "strengths": "Recognizing triggers and seeking safety can support recovery",
    "blindSpots": "Persistent alertness or avoidance may limit daily activities; these responses do not establish trauma exposure or PTSD.",
    "example": "Feeling startled by an unexpected sound or avoiding a painful reminder."
  },
  "impulsive_coping": {
    "strengths": "Recognizing immediate relief strategies can support alternative coping",
    "blindSpots": "Short-term relief may conflict with longer-term goals or relationships.",
    "example": "Continuing a comforting habit despite intending to stop."
  }
};
export interface PolarityInterpretation {
  positive: string;
  negative: string;
  balance: string;
  example: string;
}
export const polarityInterpretations: Record<PolarityId, PolarityInterpretation> = {
  "pleasure_pain": {
    "positive": "Greater relative emphasis on reward, recognition and engagement.",
    "negative": "Greater relative emphasis on anticipated difficulty, rejection and personal cost.",
    "balance": "Similar composite means; both orientations may be high or low.",
    "example": "Consider whether a new opportunity first evokes anticipated rewards or potential setbacks."
  },
  "active_passive": {
    "positive": "Greater relative emphasis on changing circumstances or responding actively to pressure.",
    "negative": "Greater relative emphasis on restraint, adaptation or withdrawal.",
    "balance": "Similar composite means do not establish flexible agency.",
    "example": "When plans change, consider whether you intervene immediately or adapt your response."
  },
  "self_other": {
    "positive": "Greater relative emphasis on personal priorities and independence.",
    "negative": "Greater relative emphasis on accommodation and others' needs.",
    "balance": "Similar composite means do not establish healthy boundaries.",
    "example": "When a request conflicts with your plans, consider how you negotiate both sets of needs."
  }
};
export const interpretationNotice = "Examples are possibilities for reflection, not predictions about an individual. Distress is not a personality strength or diagnosis. Polarity composites are exploratory contrasts, not validated measures.";
