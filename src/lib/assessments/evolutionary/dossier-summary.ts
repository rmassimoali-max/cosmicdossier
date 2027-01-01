import type { EvolutionarySummary } from "../../session";
import type { EvolutionaryResult } from "../../../utils/scoreEvolutionaryInventory";

/** Score-only projection for the primary dossier; no individual item responses. */
export function summarizeEvolutionaryResult(
  accountId: string,
  result: EvolutionaryResult,
): EvolutionarySummary {
  return {
    accountId,
    personality: Object.fromEntries(result.personality.map(({ id, t }) => [id, t])),
    distress: Object.fromEntries(result.distress.map(({ id, t }) => [id, t])),
    polarities: Object.fromEntries(result.polarities.map(({ id, difference }) => [id, difference])),
    flagged: Object.values(result.validity.flags).some(Boolean),
  };
}
