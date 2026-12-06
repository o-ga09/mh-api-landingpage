import ChangelogStatic from "@/components/contents/changelog-static";
import ReleaseChangelog from "@/components/contents/release-changelog";
import { fetchReleases } from "@/lib/releases";

export const revalidate = 3600;

export default async function ChangelogPage() {
  const releases = await fetchReleases();
  if (!releases) return <ChangelogStatic />;
  return <ReleaseChangelog releases={releases} locale="ja" />;
}
