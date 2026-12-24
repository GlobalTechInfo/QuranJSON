export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}

// Use NEXT_PUBLIC_SITE_URL if the host sets it (Vercel/Netlify), otherwise
// fall back to the GitHub Pages domain. Always prepend http:// so that
// new URL() never throws because of a missing protocol.
export const siteUrl = (() => {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl) {
    // Ensure the env var has a protocol; if not, prepend http:/
    return /^[a-z]+:/i.test(envUrl) ? envUrl : `http://${envUrl}`;
  }
  // Static export default – use http:// (the site works fine over HTTP
  // when served from CDN/Netlify/Vercel static targets).
  return "http://globaltechinfo.github.io";
})();

export const siteName = "Holy Quran";

export const siteDescription =
  "Read the Quran in Arabic with English and Indonesian translations, Kemenag tafsir and recitation audio - open JSON data and a free API.";

export const githubUrl = "https://github.com/GlobalTechInfo/QuranJSON";

export const rawBaseUrl = "https://raw.githubusercontent.com/GlobalTechInfo/QuranJSON/master";
