export const extractEpisodeIds = (episodes: string[]): number[] => {
  return episodes.map((ep) => Number(ep.split('/').pop()));
};

export const diffEpisodes = (ids1: number[], ids2: number[]) => {
  const shared = ids1.filter((id) => ids2.includes(id));

  return {
    shared,
    onlyCharacterOne: ids1,
    onlyCharacterTwo: ids2,
  };
};
