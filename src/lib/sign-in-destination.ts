// Only allow known internal destinations; never redirect to user-supplied URLs.
export const evolutionaryAssessmentPath = "/assessments/evolutionary-personality-inventory";
export const evolutionarySignInPath = "/sign-in?next=evolutionary-personality-inventory";

export function signInDestination(next: string | null): string {
  switch (next) {
    case "pricing":
      return "/pricing";
    case "evolutionary-personality-inventory":
      return evolutionaryAssessmentPath;
    default:
      return "/dashboard";
  }
}

// Email confirmation can open a new tab. Keep only a short-lived, fixed
// continuation marker in this browser, never credentials or assessment answers.
const confirmationKey = "cosmic:evolutionary-confirmation";
const confirmationLifetime = 24 * 60 * 60 * 1000;

export function rememberEvolutionaryConfirmation(needed: boolean) {
  try {
    if (needed) localStorage.setItem(confirmationKey, String(Date.now() + confirmationLifetime));
    else localStorage.removeItem(confirmationKey);
  } catch {
    // The original sign-in URL still works when browser storage is unavailable.
  }
}

export function hasEvolutionaryConfirmation(): boolean {
  try {
    const expires = Number(localStorage.getItem(confirmationKey));
    if (expires > Date.now() && expires <= Date.now() + confirmationLifetime) return true;
    localStorage.removeItem(confirmationKey);
  } catch {
    // Do not block email confirmation when browser storage is unavailable.
  }
  return false;
}
