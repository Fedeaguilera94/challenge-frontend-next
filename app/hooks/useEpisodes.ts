'use client';

import { useEffect, useState } from 'react';

import { getCharacter } from '../services/character';
import { getEpisodesByIds } from '../services/episode';
import { Episode } from '../types/episode/episode';
import { extractEpisodeIds, diffEpisodes } from '../utils/episode';

export function useEpisodes(id1: number, id2: number) {
  const [data, setData] = useState<{
    sharedEpisodes: Episode[];
    characterOneEpisodes: Episode[];
    characterTwoEpisodes: Episode[];
  } | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEpisodes = async () => {
      setLoading(true);

      const [character1, character2] = await Promise.all([
        getCharacter(id1),
        getCharacter(id2),
      ]);

      const ids1 = extractEpisodeIds(character1.episode);
      const ids2 = extractEpisodeIds(character2.episode);

      const { shared, onlyCharacterOne, onlyCharacterTwo } = diffEpisodes(
        ids1,
        ids2,
      );

      const allUniqueIds = Array.from(new Set([...ids1, ...ids2]));

      const allEpisodesData = await getEpisodesByIds(allUniqueIds);

      setData({
        sharedEpisodes: allEpisodesData.filter((e) => shared.includes(e.id)!),
        characterOneEpisodes: allEpisodesData.filter(
          (e) => onlyCharacterOne.includes(e.id)!,
        ),
        characterTwoEpisodes: allEpisodesData.filter(
          (e) => onlyCharacterTwo.includes(e.id)!,
        ),
      });
      setLoading(false);
    };

    fetchEpisodes();
  }, [id1, id2]);

  return { ...data, loading };
}
