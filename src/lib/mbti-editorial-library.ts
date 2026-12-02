import type { EditorialProfile, EditorialType } from "./mbti-editorial";
import { NT_PROFILES } from "./mbti-editorial-nt";
import { NT_REMAINING_PROFILES } from "./mbti-editorial-nt2";
import { NF_PROFILES } from "./mbti-editorial-nf";
import { NF_REMAINING_PROFILES } from "./mbti-editorial-nf2";
import { SJ_PROFILES } from "./mbti-editorial-sj";
import { SJ_REMAINING_PROFILES } from "./mbti-editorial-sj2";
import { SP_PROFILES } from "./mbti-editorial-sp";
import { SP_REMAINING_PROFILES } from "./mbti-editorial-sp2";

export const MBTI_EDITORIAL: Record<EditorialType, EditorialProfile> = {
  ...NT_PROFILES,
  ...NT_REMAINING_PROFILES,
  ...NF_PROFILES,
  ...NF_REMAINING_PROFILES,
  ...SJ_PROFILES,
  ...SJ_REMAINING_PROFILES,
  ...SP_PROFILES,
  ...SP_REMAINING_PROFILES,
};
