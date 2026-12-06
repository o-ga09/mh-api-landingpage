"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GITHUB_URL,
  getAlternatePath,
  getLocale,
  getNavGroups,
  getPages,
  normalizePath,
} from "@/lib/docs-nav";
import { DocToc } from "./doc-toc";
import { ThemeToggle } from "./theme-toggle";

const TEXT = {
  ja: {
    skip: "本文へスキップ",
    search: "モンスター・エンドポイントを検索",
    menu: "ドキュメントメニュー",
    theme: "テーマ切替",
    lang: "言語",
    toc: "目次",
    overview: "概要",
    prev: "前へ",
    next: "次へ",
    version: "最新版 v1",
    tagline: "・無料のオープンソース REST API",
    spec: "GitHub で仕様を見る",
    rights: "© 2025 Monster Hunter API. すべての権利はそれぞれの所有者に帰属します。",
  },
  en: {
    skip: "Skip to content",
    search: "Search monsters and endpoints",
    menu: "Documentation menu",
    theme: "Toggle theme",
    lang: "Language",
    toc: "On this page",
    overview: "Overview",
    prev: "Previous",
    next: "Next",
    version: "Latest v1",
    tagline: " · Free, open-source REST API",
    spec: "View the spec on GitHub",
    rights:
      "© 2025 Monster Hunter API. All rights belong to their respective owners.",
  },
};

export const DocShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = normalizePath(usePathname() ?? "/");
  const locale = getLocale(pathname);
  const t = TEXT[locale];
  const groups = getNavGroups(locale);
  const pages = getPages(locale);
  const index = pages.findIndex((p) => p.href === pathname);
  const prev = index > 0 ? pages[index - 1] : undefined;
  const next = index >= 0 ? pages[index + 1] : undefined;

  return (
    <>
      <a className="docs-skip" href="#main">
        {t.skip}
      </a>
      <header className="docs-top">
        <Link
          className="docs-brand"
          href={locale === "en" ? "/en" : "/"}
          aria-label="MH-API"
        >
          <span className="docs-mark" aria-hidden="true">
            MH
          </span>
          MH-API
        </Link>
        <div className="docs-search" aria-hidden="true">
          <span>⌕</span>
          {t.search}
          <kbd>⌘K</kbd>
        </div>
        <div className="docs-tools">
          <a
            className="docs-chip docs-hide-m"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <div className="docs-lang" role="group" aria-label={t.lang}>
            <Link
              className="docs-chip"
              href={locale === "ja" ? pathname : getAlternatePath(pathname)}
              aria-current={locale === "ja" ? "true" : undefined}
              lang="ja"
            >
              日本語
            </Link>
            <Link
              className="docs-chip"
              href={locale === "en" ? pathname : getAlternatePath(pathname)}
              aria-current={locale === "en" ? "true" : undefined}
              lang="en"
            >
              EN
            </Link>
          </div>
          <ThemeToggle label={t.theme} />
        </div>
      </header>

      <div className="docs-shell">
        <aside className="docs-side" aria-label={t.menu}>
          {groups.map((g) => (
            <div className="docs-grp" key={g.title}>
              <h2>{g.title}</h2>
              <nav className="docs-nav" aria-label={g.title}>
                {g.items.map((item) => {
                  const current = !item.anchor && !item.external && item.href === pathname;
                  const inner = (
                    <>
                      {item.method && (
                        <span className="docs-method">{item.method}</span>
                      )}
                      {item.label}
                    </>
                  );
                  return item.external ? (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                    >
                      {inner}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </aside>

        <div className="docs-main">
          <div className="docs-ver">
            <b>{t.version}</b>
            <span>{t.tagline}</span>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              {t.spec}
            </a>
          </div>

          <article className="docs-article" id="main" tabIndex={-1}>
            {children}

            <nav className="docs-pager" aria-label="Pager">
              {prev && (
                <Link href={prev.href}>
                  <small>{t.prev}</small>
                  <b>{prev.label}</b>
                </Link>
              )}
              {next && (
                <Link href={next.href} className="docs-next">
                  <small>{t.next}</small>
                  <b>{next.label}</b>
                </Link>
              )}
            </nav>
          </article>

          <footer className="docs-foot">{t.rights}</footer>
        </div>

        <DocToc title={t.toc} overview={t.overview} />
      </div>
    </>
  );
};
