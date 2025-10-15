export function isASC(
  collection: number[]
): boolean {
  for (let i = 1; i < collection.length; i++) {
    const curr = collection[i] == null ? -1 : collection[i]!;
    const prev = collection[i-1] == null ? -1 : collection[i-1]!;
    if (curr < prev) {
      return false;
    }
  }
  return true;
}

export function isDESC(
  collection: number[]
): boolean {
  for (let i = 1; i < collection.length; i++) {
    const curr = collection[i] == null ? -1 : collection[i]!;
    const prev = collection[i-1] == null ? -1 : collection[i-1]!;
    if (curr > prev) {
      return false;
    }
  }
  return true;
}