export function isCompleteDossierAccessEnabled(env: Record<string, string | undefined>): boolean;
export function isDossierAccessOriginAllowed(
  env: Record<string, string | undefined>,
  origin: string | null | undefined,
): boolean;
