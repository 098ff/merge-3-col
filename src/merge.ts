import { isASC, isDESC } from './helper';

export default function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  if (!isASC(collection_1) || !isASC(collection_2) || !isDESC(collection_3)) {
    console.log('Invalid input');
    return [];
  }

  const result: number[] = [];
  let i = 0;
  let j = 0;
  let k = collection_3.length - 1;

  while (i < collection_1.length || j < collection_2.length || k >= 0) {
    // If index not out of bound, then assign each val with 'not null' value in that collection
    // Else assign 'Infinity' for easy to compare minimum current val (minVal)
    const val1 = i < collection_1.length ? collection_1[i]! : Infinity;
    const val2 = j < collection_2.length ? collection_2[j]! : Infinity;
    const val3 = k >= 0 ? collection_3[k]! : Infinity;

    if (val1 < 0 || val2 < 0 || val3 < 0) {
        console.log('Invalid input');
        return [];
    }

    const minVal = Math.min(val1, val2, val3);

    if (minVal === val1) {
      result.push(val1);
      i++;
    } else if (minVal === val2) {
      result.push(val2);
      j++;
    } else {
      result.push(val3);
      k--;
    }
  }

  return result;
}