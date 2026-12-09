import { describe, expect, it } from 'vitest';

import { armoryUrl } from '../src/discord/armory';

const BASE = 'https://worldofwarcraft.blizzard.com';

describe('armoryUrl', () => {
  it('builds the realmless Forever armory URL for EU', () => {
    expect(armoryUrl('eu', 'raekwon-rosebrook')).toBe(
      `${BASE}/en-gb/forever/eu/armory/character/raekwon-rosebrook`,
    );
  });

  it('maps every region to its site locale', () => {
    expect(armoryUrl('us', 'a-b')).toContain('/en-us/forever/us/');
    expect(armoryUrl('kr', 'a-b')).toContain('/ko-kr/forever/kr/');
    expect(armoryUrl('tw', 'a-b')).toContain('/zh-tw/forever/tw/');
  });

  it('ignores case in the region and the slug', () => {
    expect(armoryUrl('EU', 'Raekwon-Rosebrook')).toBe(armoryUrl('eu', 'raekwon-rosebrook'));
  });

  it('falls back to en-us for an unknown region', () => {
    expect(armoryUrl('xx', 'a-b')).toBe(`${BASE}/en-us/forever/xx/armory/character/a-b`);
  });

  it('percent-encodes accented letters', () => {
    expect(armoryUrl('eu', 'zoë-smith')).toBe(
      `${BASE}/en-gb/forever/eu/armory/character/zo%C3%AB-smith`,
    );
  });
});
