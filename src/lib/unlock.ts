import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { verifyUnlockPayment } from "./stripe.functions";
import { getAccountDossierUnlock } from "./dossier-access/access.functions";

const RECEIPT_KEY = "cosmic-dossier:stripe-session";
const ACCESS_EVENT_KEY = "cosmic-dossier:access-event";

export function getLegacyDossierReceipt(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const receipt = window.localStorage.getItem(RECEIPT_KEY);

    return receipt && /^cs_(test|live)_[A-Za-z0-9]+$/.test(receipt) ? receipt : null;
  } catch {
    return null;
  }
}

export function notifyDossierAccessChanged(broadcast = false) {
  if (typeof window === "undefined") return;

  if (broadcast) {
    try {
      window.localStorage.setItem(ACCESS_EVENT_KEY, String(Date.now()) + ":" + Math.random());
    } catch {
      /* Browser storage may be unavailable. */
    }
  }

  window.dispatchEvent(new Event("cosmic-unlock"));
}

/** Preserves the original guest receipt mechanism. */
export function setUnlocked(sessionId: string) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(RECEIPT_KEY, sessionId);
  } catch {
    /* Storage may be disabled. */
  }

  notifyDossierAccessChanged();
}

/** Verifies guest receipts or authenticated account ownership. */
export function useUnlocked(): boolean {
  const verify = useServerFn(verifyUnlockPayment);
  const verifyAccount = useServerFn(getAccountDossierUnlock);

  const [unlocked, setUnlockedState] = useState(false);

  useEffect(() => {
    let active = true;
    let revision = 0;

    const check = async () => {
      const current = ++revision;

      const update = (value: boolean) => {
        if (active && revision === current) setUnlockedState(value);
      };

      if (import.meta.env.DEV) {
        update(true);
        return;
      }

      update(false);

      const receipt = getLegacyDossierReceipt();

      if (receipt) {
        try {
          const result = await verify({
            data: { sessionId: receipt },
          });

          if (result.paid) {
            update(true);
            return;
          }
        } catch {
          // Continue to account-based verification.
        }
      }

      try {
        const account = await verifyAccount();
        update(account.unlocked);
      } catch {
        update(false);
      }
    };

    const onChange = () => void check();

    const onStorage = (event: StorageEvent) => {
      if (event.key === RECEIPT_KEY || event.key === ACCESS_EVENT_KEY || event.key === null)
        void check();
    };

    void check();

    window.addEventListener("cosmic-unlock", onChange);
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onChange);

    return () => {
      active = false;
      revision++;

      window.removeEventListener("cosmic-unlock", onChange);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onChange);
    };
  }, [verify, verifyAccount]);

  return unlocked;
}
