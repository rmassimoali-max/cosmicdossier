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

export const ATTACHMENT_EXPANSIONS: Partial<Record<AttachmentSlug, AttachmentExpansion>> = {};
