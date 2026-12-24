export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}

// Use the env var if explicitly provided (e.g. by the host), otherwise default to
// the GitHub Pages domain. Do NOT fall back to a dynamic NEXT_PUBLIC_SITE_URL set
// by the CI platform, because that URL may not match the final deploy domain.
export const siteUrl = `https://globaltechinfo.github.io${basePath}`.replace(/\/$/, "");

export const siteName = "Holy Quran";

export const siteDescription =
  "Read the Quran in Arabic with English and Indonesian translations, Kemenag tafsir and recitation audio - open JSON data and a free API.";

export const githubUrl = "https://github.com/GlobalTechInfo/QuranJSON";

export const rawBaseUrl = "https://raw.githubusercontent.com/GlobalTechInfo/QuranJSON/master";
