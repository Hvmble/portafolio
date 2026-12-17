import { useEffect, useState } from "react";

export type Lang = "es" | "en";

export function usePortfolioLang(): Lang {
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    const read = (): Lang => {
      try {
        const saved = localStorage.getItem("portfolio-interactivo-lang");
        if (saved === "en" || saved === "es") return saved;
      } catch {}
      return document.documentElement.lang === "en" ? "en" : "es";
    };

    setLang(read());

    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<Lang>).detail;
      if (detail === "es" || detail === "en") setLang(detail);
      else setLang(read());
    };

    const onStorage = () => setLang(read());

    window.addEventListener("portfolio:langchange", onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("portfolio:langchange", onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return lang;
}
