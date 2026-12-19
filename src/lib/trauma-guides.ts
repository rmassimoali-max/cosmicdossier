import type { TraumaSlug } from "./trauma";
import type { TraumaGuide } from "./trauma-guide-types";
import { ptsdGuide } from "./trauma-ptsd";
import { complexPtsdGuide } from "./trauma-complex-ptsd";
import { acuteStressGuide } from "./trauma-acute-stress";
import { adjustmentGuide } from "./trauma-adjustment";
import { dissociationGuide } from "./trauma-dissociation";
import { attachmentTraumaGuide } from "./trauma-attachment";
import { nervousSystemGuide } from "./trauma-nervous-system";
import { betrayalTraumaGuide } from "./trauma-betrayal";

import { didGuide } from "./trauma-did";
import { dpdrGuide } from "./trauma-dpdr";

export const traumaGuides: Record<TraumaSlug, TraumaGuide> = {
  "post-traumatic-stress-disorder": ptsdGuide,
  "complex-ptsd": complexPtsdGuide,
  "acute-stress-disorder": acuteStressGuide,
  "adjustment-disorders": adjustmentGuide,
  "dissociation-and-dissociative-responses": dissociationGuide,
  "dissociative-identity-disorder": didGuide,
  "depersonalization-derealization-disorder": dpdrGuide,
  "attachment-trauma": attachmentTraumaGuide,
  "nervous-system-and-trauma-responses": nervousSystemGuide,
  "betrayal-and-relational-trauma": betrayalTraumaGuide,
};
