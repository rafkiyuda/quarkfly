"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { en, type Content } from "./en";
import { id } from "./id";
import { zh } from "./zh";

export type Lang = "en" | "id" | "zh";

export const languages: { code: Lang; short: string; name: string; html: string }[] = [
  { code: "en", short: "EN", name: en.langName, html: "en" },
  { code: "id", short: "ID", name: id.langName, html: "id" },
  { code: "zh", short: "中文", name: zh.langName, html: "zh-CN" },
];

const dict: Record<Lang, Content> = { en, id, zh };

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function isLang(v: unknown): v is Lang {
  return v === "en" || v === "id" || v === "zh";
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  // English is the default; a saved choice is applied after the first paint.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (isLang(saved)) setLangState(saved);
    } catch {
      /* storage can be unavailable; stay on English */
    }
  }, []);

  useEffect(() => {
    const html = languages.find((l) => l.code === lang)?.html ?? "en";
    document.documentElement.lang = html;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* the choice still applies to this visit */
    }
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function useT(): Content {
  return dict[useContext(LangContext).lang];
}
