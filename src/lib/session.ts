import { useEffect, useState } from "react";
import type { NatalChart } from "./astro";
import type { Estimate } from "./assessments";
import type { Psy5Summary } from "./assessments/comprehensive-psy5/dossier-summary";

export type EvolutionarySummary = {
  accountId?: string | undefined;
  personality: Record<string, number>;
  distress: Record<string, number>;
  polarities: Record<string, number>;
  flagged: boolean;
};

export type PersonInput = {
  /** Report-only account summary; never attached to the persisted session. */
  evolutionary?: EvolutionarySummary | undefined;
  /** Report-only account summary; never attached to the persisted session. */
  psy5?: Psy5Summary | undefined;
  name: string;
  dob: string;
  birthTime: string;
  birthPlace: string;
  gender?: string | undefined;
  relationshipStatus?: string | undefined;
  mbti?: string | undefined;
  mbtiEstimates?: Estimate[] | undefined;
  enneagramType?: string | undefined;
  enneagramWing?: string | undefined;
  enneagramInstinct?: string | undefined;
  enneagramEstimates?: Estimate[] | undefined;
  attachment?: string | undefined;
  attachmentEstimates?: Estimate[] | undefined;
  bigFive?: Record<string, number> | undefined;
  hexaco?: Record<string, number> | undefined;
  hsp?: number | undefined;
  assessmentResults?: Record<string, Record<string, number>> | undefined;
  assessmentSources?: Record<string, string> | undefined;
};

export type DossierSection = { title: string; body: string; footer?: string };
export type Dossier = {
  headline: string;
  synthesis: string;
  dominantTraits: string[];
  sections: DossierSection[];
};

export type SessionState = {
  p1: PersonInput;
  dossierRevision?: number | undefined;
  hasGeneratedDossier?: boolean | undefined;
  p2?: PersonInput | null | undefined;
  charts?: { p1?: NatalChart | undefined; p2?: NatalChart | undefined } | undefined;
  dossier?:
    | {
        p1?: Dossier | undefined;
        p2?: Dossier | undefined;
        synastry?: Dossier | undefined;
      }
    | undefined;
};

export const emptyPerson = (): PersonInput => ({
  name: "",
  dob: "",
  birthTime: "",
  birthPlace: "",
});

export const DOSSIER_REVISION = 4;

const KEY = "cosmic-dossier-v1";
const initial: SessionState = { p1: emptyPerson(), p2: null };

let state: SessionState = initial;
let hydrated = false;
let accountScope: string | null = null;
const listeners = new Set<() => void>();

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      state = clearPsy5Summary(
        clearEvolutionarySummary({ ...initial, ...(JSON.parse(raw) as SessionState) }),
      );
      window.localStorage.setItem(KEY, JSON.stringify(state));
      if (state.dossier && state.dossierRevision !== DOSSIER_REVISION) {
        state = {
          ...state,
          hasGeneratedDossier: Boolean(state.dossier.p1 || state.hasGeneratedDossier),
          dossier: undefined,
        };
      }
    }
  } catch {
    /* ignore */
  }
}

export function getSession(): SessionState {
  hydrate();
  return state;
}

export function setSession(patch: Partial<SessionState> | ((s: SessionState) => SessionState)) {
  hydrate();
  const hadDossier = Boolean(state.dossier?.p1 || state.hasGeneratedDossier);
  const previous = state;
  state = typeof patch === "function" ? patch(state) : { ...state, ...patch };
  if (state === previous) return;
  if (
    state.dossier === previous.dossier &&
    (state.p1 !== previous.p1 || state.p2 !== previous.p2)
  ) {
    state = { ...state, dossier: undefined };
  }
  if (state.dossier?.p1) state = { ...state, dossierRevision: DOSSIER_REVISION };
  if (hadDossier || state.dossier?.p1) state = { ...state, hasGeneratedDossier: true };
  if (typeof window !== "undefined" && !accountScope) {
    try {
      window.localStorage.setItem(KEY, serializePersistentSession(state));
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((l) => l());
}

export function clearEvolutionarySummary(s: SessionState): SessionState {
  if (!s.p1.evolutionary && !s.p2?.evolutionary) return s;
  return {
    ...s,
    p1: { ...s.p1, evolutionary: undefined },
    p2: s.p2 ? { ...s.p2, evolutionary: undefined } : s.p2,
    dossier: undefined,
    hasGeneratedDossier: Boolean(s.dossier?.p1 || s.hasGeneratedDossier),
  };
}

// Defense in depth: even if a later caller attaches a report-only PSY-5
// summary to session state, neither the summary nor derived text is persisted.
export function clearPsy5Summary(s: SessionState): SessionState {
  if (!s.p1.psy5 && !s.p2?.psy5) return s;
  return {
    ...s,
    p1: { ...s.p1, psy5: undefined },
    p2: s.p2 ? { ...s.p2, psy5: undefined } : s.p2,
    dossier: undefined,
    hasGeneratedDossier: Boolean(s.dossier?.p1 || s.hasGeneratedDossier),
  };
}

export function serializePersistentSession(s: SessionState): string {
  return JSON.stringify(clearPsy5Summary(clearEvolutionarySummary(s)));
}

export function evolutionaryAccountState(s: SessionState, accountId: string | null): SessionState {
  const summaries = [s.p1.evolutionary, s.p2?.evolutionary].filter(Boolean);
  return summaries.some((summary) => !accountId || summary?.accountId !== accountId)
    ? clearEvolutionarySummary(s)
    : s;
}

export function reconcileEvolutionaryAccount(accountId: string | null) {
  setSession((s) => evolutionaryAccountState(s, accountId));
}

export function removeLocalEvolutionarySummary() {
  setSession(clearEvolutionarySummary);
}

export function resetSession() {
  state = { p1: emptyPerson(), p2: null };
  if (typeof window !== "undefined" && !accountScope) window.localStorage.removeItem(KEY);
  listeners.forEach((l) => l());
}

/** Account data never enters the unowned guest storage key. */
export function activateAccountSession(accountId: string, snapshot: SessionState) {
  hydrate();
  accountScope = accountId;
  state = clearPsy5Summary(clearEvolutionarySummary({ ...initial, ...snapshot }));
  listeners.forEach((listener) => listener());
}

export function activateGuestSession() {
  if (!accountScope) return;
  accountScope = null;
  hydrated = false;
  state = initial;
  hydrate();
  listeners.forEach((listener) => listener());
}

export function subscribeSession(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getGuestSession(): SessionState {
  if (typeof window === "undefined") return initial;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<SessionState>;
    return clearPsy5Summary(
      clearEvolutionarySummary({
        ...initial,
        ...parsed,
        p1: { ...emptyPerson(), ...parsed.p1 },
        p2: parsed.p2 ? { ...emptyPerson(), ...parsed.p2 } : null,
      }),
    );
  } catch {
    return initial;
  }
}

export function hasAssessmentData(p: PersonInput) {
  return Boolean(
    p.mbti ||
    p.enneagramType ||
    p.attachment ||
    p.bigFive ||
    p.hexaco ||
    typeof p.hsp === "number" ||
    Object.keys(p.assessmentResults ?? {}).length ||
    p.evolutionary ||
    p.psy5,
  );
}

export function useSession(): SessionState {
  const [, force] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    hydrate();
    setReady(true);
    const l = () => force((n) => n + 1);
    listeners.add(l);
    const sync = (event: StorageEvent) => {
      if (accountScope || (event.key !== KEY && event.key !== null)) return;
      hydrated = false;
      state = initial;
      hydrate();
      listeners.forEach((listener) => listener());
    };
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("storage", sync);
      listeners.delete(l);
    };
  }, []);
  return ready ? state : initial;
}

export function personLabel(p: PersonInput) {
  return p.name.trim() || "Unnamed";
}

export function ageFrom(dob: string) {
  if (!dob) return null;
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age -= 1;
  return age;
}

export function canGenerateDossier(s: SessionState): boolean {
  const valid = (p: PersonInput) => Boolean(p.dob) === Boolean(p.birthPlace.trim());
  return (
    hasAssessmentData(s.p1) ||
    Boolean(s.p1.dob && s.p1.birthPlace.trim()) ||
    (Boolean(s.p1.name.trim()) && valid(s.p1) && (!s.p2 || valid(s.p2)))
  );
}
