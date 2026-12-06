const REPO = "o-ga09/MH-API";
const REVALIDATE_SECONDS = 3600;

export type ReleaseItem = {
  title: string;
  url?: string;
};

export type Release = {
  version: string;
  publishedAt: string;
  url: string;
  prerelease: boolean;
  items: ReleaseItem[];
};

type GitHubRelease = {
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
};

// "* タイトル by @user in https://github.com/.../pull/1" 形式の行を解析する
const ITEM_PATTERN = /^\*\s+(.+?)\s+by\s+@(\S+)\s+in\s+(\S+)\s*$/;

export function parseReleaseBody(body: string): ReleaseItem[] {
  const items: ReleaseItem[] = [];
  let inChanges = false;

  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith("## ")) {
      inChanges = /what'?s changed/i.test(line);
      continue;
    }
    if (!inChanges || !line.startsWith("* ")) continue;

    const match = ITEM_PATTERN.exec(line);
    if (!match) {
      items.push({ title: line.replace(/^\*\s+/, "") });
      continue;
    }
    const [, title, author, url] = match;
    // 依存関係の自動更新はノイズになるため除外
    if (author.startsWith("dependabot")) continue;
    items.push({ title, url });
  }
  return items;
}

/**
 * mh-api の GitHub Releases を取得する。
 * 失敗時は null を返し、呼び出し側で静的データへフォールバックする。
 */
export async function fetchReleases(): Promise<Release[] | null> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/repos/${REPO}/releases?per_page=100`,
      { headers, next: { revalidate: REVALIDATE_SECONDS } },
    );
    if (!res.ok) return null;

    const data = (await res.json()) as GitHubRelease[];
    const releases = data
      .filter((r) => !r.draft && r.published_at)
      .map<Release>((r) => ({
        version: r.tag_name,
        publishedAt: r.published_at as string,
        url: r.html_url,
        prerelease: r.prerelease,
        items: parseReleaseBody(r.body ?? ""),
      }))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

    return releases.length > 0 ? releases : null;
  } catch {
    return null;
  }
}
