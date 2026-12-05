import type { NeurodevelopmentalGuideRegistry } from "./neurodevelopmental-guide-types";
import { adhdGuide } from "./neurodevelopmental-adhd";
import { autismGuide } from "./neurodevelopmental-autism";
import { ticGuide } from "./neurodevelopmental-tics";
import { learningGuide } from "./neurodevelopmental-learning";
import { communicationGuide } from "./neurodevelopmental-communication";
import { audhdGuide } from "./neurodevelopmental-audhd";
import { maskingGuide } from "./neurodevelopmental-masking";
import { sensoryGuide } from "./neurodevelopmental-sensory";

export const neurodevelopmentalGuides: NeurodevelopmentalGuideRegistry = {
  adhd: adhdGuide,
  "autism-spectrum-disorder": autismGuide,
  "tic-disorders-and-tourette-syndrome": ticGuide,
  "specific-learning-disorders": learningGuide,
  "communication-and-motor-disorders": communicationGuide,
  "audhd-co-occurring-autism-and-adhd": audhdGuide,
  "masking-and-neurodivergent-burnout": maskingGuide,
  "sensory-processing-and-executive-functioning": sensoryGuide,
};
