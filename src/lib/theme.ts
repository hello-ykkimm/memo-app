"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "./theme-script";

export type Theme = "light" | "dark";

const query = () => window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

// 지금 화면의 테마. 직접 고른 값(data-theme)이 있으면 그것을, 없으면 휴대폰 설정을 따른다.
function current(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return query().matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const mq = query();
  mq.addEventListener("change", onChange);
  return () => {
    listeners.delete(onChange);
    mq.removeEventListener("change", onChange);
  };
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, current, () => "light");
}

// 라이트와 다크를 번갈아 바꾸고, 고른 값은 이 브라우저에 기억해 둔다.
export function toggleTheme() {
  const next: Theme = current() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
  listeners.forEach((l) => l());
}
