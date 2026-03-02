import { Character } from '../types/character/character';

export const getCharacter = async (id: number): Promise<Character> => {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    console.error(`Status: ${res.status} - ${res.statusText}`);
  }
  return res.json();
};
