"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useReducedMotionPreference } from "@/lib/motion/hooks";

interface IntroContextValue {
  introActive: boolean;
  heroReady: boolean;
  finishIntro: () => void;
}

const IntroContext = createContext<IntroContextValue>({
  introActive: false,
  heroReady: true,
  finishIntro: () => {},
});

export function useIntroState() {
  return useContext(IntroContext);
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [introActive, setIntroActive] = useState(false);
  const [heroReady, setHeroReady] = useState(true);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    if (reduced) {
      setIntroActive(false);
      setHeroReady(true);
      return;
    }
    try {
      if (sessionStorage.getItem("sr_intro_seen") === "1") {
        setIntroActive(false);
        setHeroReady(true);
        return;
      }
      setIntroActive(true);
      setHeroReady(false);
    } catch {
      setIntroActive(false);
      setHeroReady(true);
    }
  }, [reduced]);

  const finishIntro = () => {
    try {
      sessionStorage.setItem("sr_intro_seen", "1");
    } catch {
      // ignore storage restrictions
    }
    setIntroActive(false);
    setHeroReady(true);
  };

  return (
    <IntroContext.Provider value={{ introActive, heroReady, finishIntro }}>
      {children}
    </IntroContext.Provider>
  );
}
