import { getNextParams } from '../selectCard';

describe('getNextParams', () => {
  const table1 = 'table1Page';

  test('debe deseleccionar si el ID ya está en la URL (Toggle)', () => {
    const params = new URLSearchParams('selectedCharacter1=42');
    const result = getNextParams(params, table1, '42');

    expect(result.url).toBe('/?');
  });

  test('debe dar error si el ID ya existe en la tabla espejo', () => {
    const params = new URLSearchParams('selectedCharacter2=42');
    const result = getNextParams(params, table1, '42');

    expect(result.error).toContain('Characters cannot be the same');
    expect(result.url).toBeUndefined();
  });

  test('debe agregar el ID si no hay conflictos', () => {
    const params = new URLSearchParams('');
    const result = getNextParams(params, table1, '42');

    expect(result.url).toBe('/?selectedCharacter1=42');
  });
});
