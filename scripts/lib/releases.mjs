// The GitHub release list of UnBBayes/unbbayes, shared by the checks that compare the site with it
// (scripts/check-releases.mjs, scripts/check-news-releases.mjs; UnBBayes/unbbayes#1107, #2664, #2665).
//
// Without a token the API allows 60 requests an hour per address; in CI the workflow passes its read-only
// GITHUB_TOKEN, which has a much higher limit. One call makes one request per 100 releases.

/** Every release of UnBBayes/unbbayes, drafts included (the caller says which count as published). */
export async function fetchReleases({ token = process.env.GITHUB_TOKEN, fetchImpl = fetch, maxPages = 10 } = {}) {
  const headers = { accept: "application/vnd.github+json", "user-agent": "unbbayes-site-checks" };
  if (token) headers.authorization = `Bearer ${token}`;
  const releases = [];
  for (let page = 1; page <= maxPages; page++) {
    const res = await fetchImpl(`https://api.github.com/repos/UnBBayes/unbbayes/releases?per_page=100&page=${page}`, { headers });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const batch = await res.json();
    releases.push(...batch);
    if (batch.length < 100) break;
  }
  return releases;
}

/** The tags of the published releases: not a draft (a pre-release counts, so an rc tag is published). */
export const publishedTags = (releases) => new Set(releases.filter((r) => !r.draft).map((r) => r.tag_name));
