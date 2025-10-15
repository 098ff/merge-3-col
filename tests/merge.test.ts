import merge from '../src/merge';

describe('merge function', () => {
  test('TC1: merge three sorted arrays correctly', () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [2, 4, 6];
    const collection_3 = [9, 7, 0];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 9]);
  });

  test('TC2: handle empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test('TC3: handle when collection_1 is empty', () => {
    const collection_1: number[] = [];
    const collection_2 = [2, 4, 6];
    const collection_3 = [9, 7, 5];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([2, 4, 5, 6, 7, 9]);
  });

  test('TC4: handle when collection_2 is empty', () => {
    const collection_1 = [1, 3, 5];
    const collection_2: number[] = [];
    const collection_3 = [8, 6, 4];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([1, 3, 4, 5, 6, 8]);
  });

  test('TC5: handle when collection_3 is empty', () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [2, 4, 6];
    const collection_3: number[] = [];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('TC6: handle single element arrays', () => {
    const collection_1 = [5];
    const collection_2 = [3];
    const collection_3 = [7];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([3, 5, 7]);
  });

  test('TC7: handle arrays with different lengths', () => {
    const collection_1 = [1, 5, 9, 13];
    const collection_2 = [2];
    const collection_3 = [12, 8];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([1, 2, 5, 8, 9, 12, 13]);
  });

  test('TC8: handle arrays with duplicate values', () => {
    const collection_1 = [1, 3, 3, 5];
    const collection_2 = [2, 3, 4];
    const collection_3 = [5, 3, 1];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([1, 1, 2, 3, 3, 3, 3, 4, 5, 5]);
  });

  test('TC9: handle when collection_1 has negative numbers', () => {
    const collection_1 = [5, -3, 0, 2];
    const collection_2 = [4, 1, 3];
    const collection_3 = [5, 1, 2];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([]);
  });

  test('TC10: handle when collection_2 has negative numbers', () => {
    const collection_1 = [5, 3, 2];
    const collection_2 = [4, -13, 1, -3];
    const collection_3 = [5, 1, 2];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([]);
  });

  test('TC11: handle when collection_3 has negative numbers', () => {
    const collection_1 = [5, 3];
    const collection_2 = [4, 1, 3];
    const collection_3 = [-5, 1, 2];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([]);
  });

  test('TC12: handle when collection_1 is not ASC', () => {
    const collection_1 = [1, 12, 5];
    const collection_2 = [2, 4, 6];
    const collection_3 = [9, 7, 0];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([]);
  });

  test('TC13: handle when collection_2 is not ASC', () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [12, 4, 6];
    const collection_3 = [9, 7, 0];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([]);
  });

  test('TC14: handle when collection_3 is not DESC', () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [2, 4, 6];
    const collection_3 = [9, 7, 10];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([]);
  });
});