import { useEffect, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { DossierSyncContext, useDossierSync } from "@/lib/dossier-sync-context";
import { loadAccountDossier, saveAccountDossier } from "@/lib/dossier-state.functions";
import { dossierSnapshot } from "@/lib/dossier-state";
import {
  activateAccountSession,
  activateGuestSession,
  canGenerateDossier,
  getGuestSession,
  getSession,
  setSession,
  subscribeSession,
} from "@/lib/session";

/** One account hydration per document. Sign-in/out uses full navigation; a
 * cross-tab auth change reloads the document rather than leaking old state. */
export function DossierSyncProvider({ children }: { children: ReactNode }) {
  const load = useServerFn(loadAccountDossier);
  const save = useServerFn(saveAccountDossier);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [accountId, setAccountId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [canImport, setCanImport] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const retryWrite = useRef<(() => void) | null>(null);
  const pendingImport = useRef(false);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    let inFlight = false;
    let blocked = false;
    let revision = 0;
    let last = "";
    let owner: string | null = null;

    const persist = async () => {
      if (!active || !owner || inFlight || blocked) return;
      let snapshot;
      try {
        snapshot = dossierSnapshot(getSession());
      } catch {
        setSaveError(true);
        return;
      }
      const serialized = JSON.stringify(snapshot);
      if (serialized === last) {
        if (pendingImport.current) {
          try {
            localStorage.setItem("cosmic-dossier:local-imported:" + owner, "yes");
          } catch {
            /* storage unavailable */
          }
          pendingImport.current = false;
        }
        return;
      }
      inFlight = true;
      setSaving(true);
      try {
        const result = await save({ data: { accountId: owner, revision, state: snapshot } });
        if (!active) return;
        if (result.conflict) {
          blocked = true;
          throw new Error("Dossier changed on another device.");
        }
        revision = result.revision;
        last = serialized;
        setSaveError(false);
        if (pendingImport.current) {
          try {
            localStorage.setItem("cosmic-dossier:local-imported:" + owner, "yes");
          } catch {
            /* storage unavailable */
          }
          pendingImport.current = false;
        }
      } catch {
        if (active) setSaveError(true);
        return;
      } finally {
        inFlight = false;
        if (active) setSaving(false);
      }
      // Serialize writes, including edits made while the preceding request ran.
      if (active) void persist();
    };

    retryWrite.current = () => {
      if (blocked) {
        if (
          window.confirm(
            "Another device updated your dossier. Reload the account copy? Unsynced edits on this device will be discarded.",
          )
        ) {
          owner = null;
          window.location.reload();
        }
      } else void persist();
    };
    setStatus("loading");
    void load()
      .then((result) => {
        if (!active) return;
        owner = result.accountId;
        setAccountId(owner);
        if (owner && result.state) {
          const guest = getGuestSession();
          const marker = "cosmic-dossier:local-imported:" + owner;
          let imported = false;
          try {
            imported = localStorage.getItem(marker) === "yes";
          } catch {
            /* storage unavailable */
          }
          setCanImport(!imported && canGenerateDossier(guest));
          revision = result.revision;
          activateAccountSession(owner, result.state);
          last = result.needsSave ? "" : JSON.stringify(dossierSnapshot(getSession()));
          unsubscribe = subscribeSession(() => void persist());
          if (result.needsSave) void persist();
        } else {
          activateGuestSession();
          setCanImport(false);
        }
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    const onStorage = (event: StorageEvent) => {
      if (event.key === "cosmic-dossier:access-event") window.location.reload();
    };
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!owner) return;
      try {
        if (!inFlight && JSON.stringify(dossierSnapshot(getSession())) === last) return;
      } catch {
        /* invalid unsaved input */
      }
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    window.addEventListener("storage", onStorage);
    return () => {
      active = false;
      unsubscribe?.();
      retryWrite.current = null;
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [load, save, attempt]);

  const importLocal = () => {
    if (!accountId || !canImport) return;
    if (
      !window.confirm(
        "Import this browser's existing profile and birth details into your signed-in account? Only do this if the profile belongs to you.",
      )
    )
      return;
    const guest = dossierSnapshot(getGuestSession());
    pendingImport.current = true;
    setSession((current) => ({
      ...current,
      p1: {
        ...guest.p1,
        ...current.p1,
        // Existing account selections take priority; import missing information.
        name: current.p1.name || guest.p1.name,
        // Treat birth inputs as one group, never combine two people's charts.
        ...(current.p1.dob || current.p1.birthPlace || current.p1.birthTime
          ? {
              dob: current.p1.dob,
              birthPlace: current.p1.birthPlace,
              birthTime: current.p1.birthTime,
            }
          : { dob: guest.p1.dob, birthPlace: guest.p1.birthPlace, birthTime: guest.p1.birthTime }),
        assessmentResults: { ...guest.p1.assessmentResults, ...current.p1.assessmentResults },
        assessmentSources: { ...guest.p1.assessmentSources, ...current.p1.assessmentSources },
      },
      p2: current.p2 ?? guest.p2,
      dossier: undefined,
      charts: undefined,
    }));
    setCanImport(false);
  };

  return (
    <DossierSyncContext.Provider
      value={{
        status,
        accountId,
        saving,
        saveError,
        canImport,
        importLocal,
        retry: () =>
          status === "error" ? setAttempt((value) => value + 1) : retryWrite.current?.(),
      }}
    >
      {children}
    </DossierSyncContext.Provider>
  );
}

/** Use at the boundary of private/profile editing pages, not public SEO pages. */
export function DossierHydrationGate({ children }: { children: ReactNode }) {
  const sync = useDossierSync();
  if (sync.status !== "ready")
    return (
      <main className="mx-auto min-h-screen max-w-3xl px-6 py-24">
        <div className="panel p-8">
          <p role="status">
            {sync.status === "loading"
              ? "Loading your dossier…"
              : "Couldn't load your account dossier. Your saved data has not been changed."}
          </p>
          {sync.status === "error" && (
            <button type="button" onClick={sync.retry} className="mt-4 text-primary">
              Retry
            </button>
          )}
        </div>
      </main>
    );
  return (
    <>
      {sync.canImport && (
        <div className="mx-auto max-w-5xl px-6 pt-4 text-sm">
          <p>
            Existing profile details were found on this browser. Import them to make them available
            across devices.
          </p>
          <button type="button" onClick={sync.importLocal} className="mt-2 text-primary underline">
            Import my local dossier
          </button>
        </div>
      )}
      {sync.accountId && (sync.saving || sync.saveError) && (
        <div className="mx-auto max-w-5xl px-6 pt-4 text-sm" role="status">
          {sync.saveError ? (
            <>
              Dossier changes could not be synced. Keep this page open and{" "}
              <button type="button" onClick={sync.retry} className="text-primary underline">
                retry saving
              </button>
              .
            </>
          ) : (
            "Saving dossier changes…"
          )}
        </div>
      )}
      {children}
    </>
  );
}
