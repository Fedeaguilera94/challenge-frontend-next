import { Character } from '../types/character/character';

export type ApiResponse = {
  info: {
    count: number;
    pages: number;
    next: boolean | null;
    prev: boolean | null;
  };
  results: Character[];
};

export const getCharacters = async (page: number): Promise<ApiResponse> => {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character?page=${page}`,
    {
      next: { revalidate: 3600 },
    },
  );

  if (!res.ok) {
    console.error(`Status: ${res.status} - ${res.statusText}`);
    return null as unknown as ApiResponse;
  }
  return res.json();
};
