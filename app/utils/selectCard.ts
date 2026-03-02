type SelectionResult =
  | { url: string; error?: never }
  | { error: string; url?: never };

export const getNextParams = (
  currentParams: URLSearchParams,
  table: string,
  characterId: string,
): SelectionResult => {
  const params = new URLSearchParams(currentParams.toString());
  const paramKey =
    table === 'table1Page' ? 'selectedCharacter1' : 'selectedCharacter2';
  const mirrorParam =
    table === 'table1Page' ? 'selectedCharacter2' : 'selectedCharacter1';

  //error
  if (params.get(mirrorParam) === characterId) {
    return {
      error: 'Characters cannot be the same.',
    };
  }

  //toggle
  if (params.get(paramKey) === characterId) {
    params.delete(paramKey);
    return { url: `/?${params.toString()}` };
  }

  //select
  params.set(paramKey, characterId);
  return { url: `/?${params.toString()}` };
};
