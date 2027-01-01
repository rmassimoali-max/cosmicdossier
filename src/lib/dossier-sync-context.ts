import { createContext, useContext } from "react";

export type DossierSync = {
  status: "loading" | "ready" | "error";
  accountId: string | null;
  saving: boolean;
  saveError: boolean;
  canImport: boolean;
  importLocal: () => void;
  retry: () => void;
};
export const DossierSyncContext = createContext<DossierSync>({
  status: "loading",
  accountId: null,
  saving: false,
  saveError: false,
  canImport: false,
  importLocal: () => {},
  retry: () => {},
});
export const useDossierSync = () => useContext(DossierSyncContext);
