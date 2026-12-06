export type Locale = "ja" | "en";

export interface NavItem {
  label: string;
  href: string;
  // ページ内アンカー。現在地ハイライトと前後リンクの対象外
  anchor?: boolean;
  external?: boolean;
  method?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const GITHUB_URL = "https://github.com/o-ga09/MH-API";

const prefix = (locale: Locale) => (locale === "en" ? "/en" : "");

export const getLocale = (pathname: string): Locale =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ja";

export const getAlternatePath = (pathname: string): string => {
  if (getLocale(pathname) === "en") return pathname.replace(/^\/en/, "") || "/";
  return pathname === "/" ? "/en" : `/en${pathname}`;
};

export const getNavGroups = (locale: Locale): NavGroup[] => {
  const p = prefix(locale);
  const ja = locale === "ja";
  return [
    {
      title: ja ? "はじめに" : "Getting started",
      items: [
        { label: ja ? "ホーム" : "Home", href: p || "/" },
        { label: ja ? "概要" : "About", href: `${p}/about` },
      ],
    },
    {
      title: ja ? "API リファレンス" : "API reference",
      items: [
        { label: ja ? "ドキュメント" : "Documentation", href: `${p}/document` },
        {
          label: ja ? "エンドポイント" : "Endpoints",
          href: `${p}/document#section-endpoints`,
          anchor: true,
          method: "GET",
        },
        {
          label: ja ? "レスポンススキーマ" : "Response schemas",
          href: `${p}/document#section-schemas`,
          anchor: true,
        },
        {
          label: ja ? "エラーレスポンス" : "Error responses",
          href: `${p}/document#section-errors`,
          anchor: true,
        },
      ],
    },
    {
      title: ja ? "リソース" : "Resources",
      items: [
        { label: ja ? "更新履歴" : "Changelog", href: `${p}/changelog` },
        {
          label: ja ? "謝辞" : "Acknowledgements",
          href: `${p || ""}/#acknowledgement`.replace(/^\/en\/#/, "/en#"),
          anchor: true,
        },
        { label: "GitHub ↗", href: GITHUB_URL, external: true },
      ],
    },
  ];
};

// 前後ページリンクの順序（アンカー・外部リンクを除いたページ）
export const getPages = (locale: Locale): NavItem[] =>
  getNavGroups(locale)
    .flatMap((g) => g.items)
    .filter((i) => !i.anchor && !i.external);

export const normalizePath = (pathname: string): string =>
  pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
