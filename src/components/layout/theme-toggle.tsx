"use client";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "mh-theme";

export const ThemeToggle = ({ label }: { label: string }) => {
  const [theme, setTheme] = useState<Theme | null>(null);

  // data-theme 未設定（OS 設定に従う）の場合は現在の解決値を読み取る
  useEffect(() => {
    const attr = document.documentElement.dataset.theme;
    setTheme(
      attr === "light" || attr === "dark"
        ? attr
        : matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
    );
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ストレージが使えない環境では保存しない
    }
  };

  return (
    <button
      type="button"
      className="docs-chip"
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <span aria-hidden="true">{theme === "dark" ? "☾" : "☀"}</span>
      <span className="docs-hide-m">{label}</span>
    </button>
  );
};
