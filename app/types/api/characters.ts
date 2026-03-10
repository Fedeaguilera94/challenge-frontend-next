import { Character } from '../character/character';

export type ApiResponse = {
  info: {
    count: number;
    pages: number;
    next: boolean | null;
    prev: boolean | null;
  };
  results: Character[];
};
