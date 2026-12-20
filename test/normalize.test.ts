import { describe, expect, it } from 'vitest';

import type { CharacterData } from '../src/blizzard/client';
import { itemLevel, normalize } from '../src/blizzard/normalize';
import type { CharacterProfile } from '../src/blizzard/types';

function characterData(profile: Partial<CharacterProfile> = {}): CharacterData {
  return {
    profile: {
      id: 1,
      name: 'Raekwon',
      surname: 'Rosebrook',
      level: 29,
      achievement_points: 0,
      character_class: { id: 11, name: 'Druid' },
      race: { id: 4, name: 'Night Elf' },
      faction: { type: 'ALLIANCE', name: 'Alliance' },
      ...profile,
    },
    professions: {},
    specializations: {},
    achievements: { total_quantity: 0, total_points: 0 },
    titles: {},
    media: {},
    equipment: {},
    statistics: {},
  };
}

describe('itemLevel', () => {
  it.each([undefined, null, 0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    'treats %s as unknown',
    (value) => {
      expect(itemLevel(value)).toBeUndefined();
    },
  );

  it('keeps a real item level', () => {
    expect(itemLevel(18)).toBe(18);
  });
});

describe('normalize', () => {
  it('reads the equipped item level when the API sends it', () => {
    expect(normalize(characterData({ equipped_item_level: 18 })).equippedItemLevel).toBe(18);
  });

  it('leaves item level unknown when the API omits it', () => {
    expect(normalize(characterData()).equippedItemLevel).toBeUndefined();
  });
});
