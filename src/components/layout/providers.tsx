"use client";

import { MotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useState } from "react";
import { settleHash, useCleanHashes } from "@/lib/clean-url";

/*
  App-wide state: `ready` flips when the preloader has lifted. Until then the
  page is held at the top; after, a deep link such as /lagos#programme lands
  on its section. Section links never leave a "#…" in the address bar
  (see lib/clean-url.ts).
*/
type Ctx = { ready: boolean; setReady: (v: boolean) => void };

const AppCtx = createContext<Ctx>({ ready: true, setReady: () => {} });

export const useApp = () => useContext(AppCtx);

export function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!ready) {
      window.scrollTo(0, 0);
      root.style.overflow = "hidden";
      return;
    }
    root.style.overflow = "";
    // a deep link such as /lagos#programme lands on its section; the hash is then cleared
    settleHash();
  }, [ready]);
  useCleanHashes();

  return (
    <MotionConfig reducedMotion="user">
      <AppCtx.Provider value={{ ready, setReady }}>{children}</AppCtx.Provider>
    </MotionConfig>
  );
}
