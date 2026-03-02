import { Episode } from '../types/episode/episode';

export const getEpisodesByIds = async (ids: number[]): Promise<Episode[]> => {
  if (ids.length === 0) return [];

  const res = await fetch(
    `https://rickandmortyapi.com/api/episode/${ids.join(',')}`,
  );

  if (!res.ok) throw new Error('Error fetching episodes');

  return res.json();
};
