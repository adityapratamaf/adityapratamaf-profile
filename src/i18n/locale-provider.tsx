"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { defaultLocale, locales, type Locale, type Localized } from "./types";

const STORAGE_KEY = "locale";
const listeners = new Set<() => void>();

function readLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (locales as readonly string[]).includes(stored)) {
      return stored as Locale;
    }
  } catch {
    // localStorage bisa diblokir (private mode); pakai default.
  }
  return defaultLocale;
}

let current: Locale | null = null;

const store = {
  get: (): Locale => (current ??= readLocale()),
  getServer: (): Locale => defaultLocale,
  set(next: Locale) {
    current = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // abaikan
    }
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (text: Localized | string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(store.subscribe, store.get, store.getServer);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = useCallback(
    (text: Localized | string) => (typeof text === "string" ? text : text[locale]),
    [locale],
  );

  return (
    <LocaleContext value={{ locale, setLocale: store.set, t }}>{children}</LocaleContext>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale harus dipakai di dalam <LocaleProvider>");
  return ctx;
}
