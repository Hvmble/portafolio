import { useEffect, useState } from "react";

export type Lang = "es" | "en";

export function usePortfolioLang(): Lang {
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    const read = (): Lang => {
      try {
        const urlLang = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
        if (urlLang === "en" || urlLang === "es") return urlLang;
        const saved = localStorage.getItem("portfolio-interactivo-lang");
        if (saved === "en" || saved === "es") return saved;
      } catch {}
      if (document.documentElement.lang === "en") return "en";
      if (document.documentElement.lang === "es") return "es";
      const navLang = ((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
      return navLang.startsWith("es") ? "es" : "en";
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
