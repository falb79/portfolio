import { createContext, useContext, useEffect, useState } from "react";
import { content } from "./content";

const LanguageContext = createContext(null);

const STORAGE_KEY = "portfolio-language";

function getInitialLanguage() {
  // A link like ?lang=ar opens the Arabic version directly
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "ar" || fromUrl === "en") return fromUrl;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    /* localStorage not available */
  }
  return "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  // Browsers only download a font when text first uses it, which caused a
  // flash of the fallback font when switching to Arabic. Fetch the Arabic
  // weights in the background, a moment after the page has opened.
  useEffect(() => {
    if (!document.fonts?.load) return;
    const timer = setTimeout(() => {
      ["400", "500", "600", "700"].forEach((weight) => {
        document.fonts.load(`${weight} 16px "IBM Plex Sans Arabic"`, "عربي").catch(() => {});
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = content[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", content[lang].meta.description);

    // Tells Google which address belongs to this language
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = lang === "ar" ? "https://fatimalajam.com/?lang=ar" : "https://fatimalajam.com/";
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const toggleLanguage = () => setLang((current) => (current === "en" ? "ar" : "en"));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t: content[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext);
}
