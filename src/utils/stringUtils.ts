export function normalize(str: string) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

type Match = {
  start: number;
  end: number;
};

export function findSubstrings(str: string, substring: string): Match[] {
  if (!substring) return [];

  const matches: Match[] = [];
  const lowerStr = str.toLowerCase();
  const lowerSubstring = substring.toLowerCase();
  let lastIndex = 0;

  let index = lowerStr.indexOf(lowerSubstring, lastIndex);

  while (index !== -1) {
    matches.push({ start: index, end: index + substring.length });
    lastIndex = index + substring.length;
    index = lowerStr.indexOf(lowerSubstring, lastIndex);
  }

  return matches;
}
