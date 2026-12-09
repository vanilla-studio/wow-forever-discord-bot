// Blizzard's site locale for each Forever region. The armory path needs one.
const LOCALES: Record<string, string> = {
  us: 'en-us',
  eu: 'en-gb',
  kr: 'ko-kr',
  tw: 'zh-tw',
};

/**
 * Builds the official WoW Forever armory URL for a character.
 * Forever has no realms, so the path ends with the "name-surname" slug, e.g.
 * https://worldofwarcraft.blizzard.com/en-gb/forever/eu/armory/character/raekwon-rosebrook
 */
export function armoryUrl(region: string, slug: string): string {
  const r = region.toLowerCase();
  const locale = LOCALES[r] ?? 'en-us';
  return `https://worldofwarcraft.blizzard.com/${locale}/forever/${r}/armory/character/${encodeURIComponent(slug.toLowerCase())}`;
}
