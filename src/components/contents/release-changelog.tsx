import type { Release } from "@/lib/releases";

type Locale = "ja" | "en";

const TEXT = {
  ja: {
    title: "更新履歴",
    year: (y: number) => `${y}年`,
    date: (d: Date) =>
      `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日`,
    empty: "このリリースの変更内容は GitHub をご覧ください。",
    note: "注意:",
    sync:
      "このページは mh-api の GitHub リリースと自動で同期されています。",
    detail: "詳細な変更履歴については、",
    repo: "GitHub",
    detailEnd: "リポジトリをご覧ください。",
    prerelease: "プレリリース",
  },
  en: {
    title: "Changelog",
    year: (y: number) => `${y}`,
    date: (d: Date) =>
      d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      }),
    empty: "See GitHub for the changes in this release.",
    note: "Note:",
    sync: "This page is automatically synced with the mh-api GitHub releases.",
    detail: "For the full change history, please visit the ",
    repo: "GitHub",
    detailEnd: " repository.",
    prerelease: "Pre-release",
  },
} as const;

export default function ReleaseChangelog({
  releases,
  locale,
}: {
  releases: Release[];
  locale: Locale;
}) {
  const t = TEXT[locale];

  const byYear = new Map<number, Release[]>();
  for (const release of releases) {
    const year = new Date(release.publishedAt).getUTCFullYear();
    byYear.set(year, [...(byYear.get(year) ?? []), release]);
  }

  return (
    <div className="flex justify-center">
      <div className="container max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center text-ink border-b-4 border-brand pb-4">
          {t.title}
        </h1>

        <div className="space-y-10">
          {[...byYear.entries()].map(([year, list]) => (
            <section key={year}>
              <h2 className="text-2xl font-bold mb-4 text-brand-ink">
                {t.year(year)}
              </h2>
              <div className="space-y-6">
                {list.map((release) => (
                  <div
                    key={release.version}
                    className="bg-sheet rounded-card shadow-ds p-6 border border-line-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold">
                        <a
                          href={release.url}
                          className="hover:underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {release.version}
                        </a>
                        {release.prerelease && (
                          <span className="ml-2 bg-teal-soft text-teal text-xs px-2 py-0.5 rounded-full align-middle">
                            {t.prerelease}
                          </span>
                        )}
                      </h3>
                      <span className="bg-sky-soft text-sky text-xs px-3 py-1 rounded-full">
                        {t.date(new Date(release.publishedAt))}
                      </span>
                    </div>
                    {release.items.length > 0 ? (
                      <ul className="list-disc pl-5 space-y-1 text-ink-2">
                        {release.items.map((item, i) => (
                          <li key={i}>
                            {item.url ? (
                              <a
                                href={item.url}
                                className="hover:text-sky hover:underline"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {item.title}
                              </a>
                            ) : (
                              item.title
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-ink-2 text-sm">{t.empty}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}

          <div className="bg-brand-soft p-4 rounded-card border border-brand-soft-2 text-sm text-ink-2">
            <p className="font-medium mb-1">{t.note}</p>
            <p>{t.sync}</p>
            <p>
              {t.detail}
              <a
                href="https://github.com/o-ga09/MH-API/releases"
                className="text-sky hover:underline"
              >
                {t.repo}
              </a>
              {t.detailEnd}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
