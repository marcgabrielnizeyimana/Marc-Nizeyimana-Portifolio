import { Project } from './types';

/**
 * Builds a lookup mapping relative README image paths (e.g. `assets/banner.jpg`,
 * `assets/screens/01_hero.jpg`) to their live public URLs.
 */
export function buildReadmeAssetMap(project: Project): Record<string, string> {
  const map: Record<string, string> = {};
  const assets = project.assets;
  if (!assets) return map;

  if (assets.bannerImagePath) {
    map['assets/banner.jpg'] = assets.bannerImagePath;
  }

  for (const visual of assets.structureVisuals ?? []) {
    const key = `assets/${visual.id.replace(/-/g, '_')}.png`;
    map[key] = visual.src;
  }

  for (const screen of assets.screens ?? []) {
    map[`assets/screens/${screen.filename}`] = screen.src;
  }

  return map;
}

/**
 * Cleans GitHub-style README Markdown for safe inline rendering:
 * - removes HTML comments (such as internal draft notes)
 * - removes `<div align="center">` wrapper tags so inner Markdown parses cleanly
 * - rewrites relative `assets/...` image paths to their resolved public URLs
 */
export function preprocessReadmeMarkdown(
  raw: string,
  assetMap: Record<string, string>
): string {
  const withoutComments = raw.replace(/<!--[\s\S]*?-->/g, '');
  const withoutCenterWrappers = withoutComments
    .replace(/<div\s+align=["']center["']\s*>/gi, '')
    .replace(/<\/div>/gi, '');

  return withoutCenterWrappers.replace(
    /!\[([^\]]*)\]\((\.?\/?assets\/[^)\s]+)\)/g,
    (match, alt: string, rawPath: string) => {
      const normalized = rawPath.replace(/^\.\//, '');
      const resolved = assetMap[normalized];
      return resolved ? `![${alt}](${resolved})` : match;
    }
  );
}

/**
 * Creates a URL-safe heading slug ignoring emojis and punctuation, matching
 * GitHub anchor conventions used inside the README top navigation.
 */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
