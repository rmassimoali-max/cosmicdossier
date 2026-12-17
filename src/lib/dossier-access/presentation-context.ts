import { createContext, useContext } from "react";
import type { PremiumAccessSnapshot } from "./presentation";

export const PremiumAccessContext = createContext<PremiumAccessSnapshot>({ status: "loading" });

export function usePremiumAccess() {
  return useContext(PremiumAccessContext);
}
