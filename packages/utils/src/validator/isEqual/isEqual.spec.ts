import { describe, expect, it } from 'vitest';
import { isEqual } from '.';

describe('isEqual', () => {
  it('원시 값을 깊은 비교 시 동일하면 true, 동일하지 않으면 false를 반환해야 합니다.', () => {
    expect(isEqual(1, 1)).toBeTruthy();
    expect(isEqual('a', 'a')).toBeTruthy();

    expect(isEqual(1, 2)).toBeFalsy();
    expect(isEqual('a', 'b')).toBeFalsy();
  });

  it('객체/배열을 깊은 비교 시 동일하면 true, 동일하지 않으면 false를 반환해야 합니다.', () => {
    expect(isEqual({ a: 1, b: { c: 1 } }, { a: 1, b: { c: 1 } })).toBeTruthy();
    expect(
      isEqual(
        [
          [1, 2, 3],
          [4, 5, 6],
          [7, 8, 9],
        ],
        [
          [1, 2, 3],
          [4, 5, 6],
          [7, 8, 9],
        ]
      )
    ).toBeTruthy();

    expect(isEqual([1], [1, 2])).toBeFalsy();
    expect(isEqual({ a: 1, b: { c: 1 } }, { a: 1, b: { c: 2 } })).toBeFalsy();
    expect(
      isEqual(
        [
          [1, 2, 3],
          [4, 5, 6],
          [7, 8, 9],
        ],
        [
          [1, 2, 3],
          [4, '5', 6],
          [7, 8, 9],
        ]
      )
    ).toBeFalsy();
  });

  it('함수를 깊은 비교 시 동일하면 true, 동일하지 않으면 false를 반환해야 합니다.', () => {
    const origin = () => 1;
    const target = origin;
    expect(
      isEqual(
        () => 1,
        () => 1
      )
    ).toBeTruthy();
    expect(isEqual(origin, target)).toBeTruthy();
    expect(
      isEqual(
        (a: number) => a,
        (b: number) => b
      )
    ).toBeFalsy();
  });

  it('순환 참조를 가진 두 객체가 깊은 비교 시 동일하면 true, 동일하지 않으면 false를 반환해야 합니다.', () => {
    const objA: any = { a: 1 };
    const objB: any = { a: 1 };

    objA.self = objA; // objA has a circular reference to itself
    objB.self = objB;

    expect(isEqual(objA, objB)).toBeTruthy();
  });

  it('null/undefined/NaN를 깊은 비교 시 동일하면 true, 동일하지 않으면 false를 반환해야 합니다.', () => {
    expect(isEqual(null, null)).toBeTruthy();
    expect(isEqual(undefined, undefined)).toBeTruthy();
    expect(isEqual(null, undefined)).toBeFalsy();
  });

  it('Set/Map 깊은 비교 시 동일하면 true, 동일하지 않으면 false를 반환해야 합니다.', () => {
    // truthy
    expect(
      isEqual(
        new Set([1, { a: 1 }, [1, 2, { b: 2 }]]),
        new Set([1, { a: 1 }, [1, 2, { b: 2 }]])
      )
    ).toBeTruthy();

    const map1 = new Map();
    const map2 = new Map();

    map1.set(1, { a: 1 });
    map1.set(2, [1, 2, 3]);

    map2.set(1, { a: 1 });
    map2.set(2, [1, 2, 3]);

    expect(isEqual(map1, map2)).toBeTruthy();

    // falsy
    expect(isEqual(new Set(), new Map())).toBeFalsy();
    expect(isEqual(new Set([1]), new Set([1, 2]))).toBeFalsy();
    expect(
      isEqual(new Set([1, { a: 1 }, 2]), new Set([1, 2, { a: 1 }]))
    ).toBeFalsy();

    const map3 = new Map();
    const map4 = new Map();

    map3.set(1, { a: 1 });
    map3.set(2, [1, 2, 3]);

    map4.set(1, { a: 2 });
    map4.set(2, [1, 2, 4]);

    expect(
      isEqual(
        new Map([['1', 1]]),
        new Map([
          ['1', 1],
          ['2', 2],
        ])
      )
    ).toBeFalsy();
    expect(isEqual(map3, map4)).toBeFalsy();
  });

  it('순서가 다른 동일한 요소를 가진 배열의 경우 false를 반환해야 합니다.', () => {
    const arr1 = [1, 2, 3];
    const arr2 = [3, 2, 1];
    expect(isEqual(new Set(arr1), new Set(arr2))).toBeFalsy();
  });

  it('Date는 시각으로 비교해야 합니다.', () => {
    expect(isEqual(new Date(2024, 0, 1), new Date(2024, 0, 1))).toBeTruthy();
    expect(isEqual(new Date(2024, 0, 1), new Date(2024, 0, 2))).toBeFalsy();
    expect(isEqual(new Date(NaN), new Date(NaN))).toBeTruthy();
    expect(
      isEqual({ date: new Date(2024, 0, 1) }, { date: new Date(2024, 0, 2) })
    ).toBeFalsy();
  });

  it('RegExp는 source와 flags로 비교해야 합니다.', () => {
    expect(isEqual(/abc/g, /abc/g)).toBeTruthy();
    expect(isEqual(/abc/g, /abc/i)).toBeFalsy();
    expect(isEqual(/abc/, /abd/)).toBeFalsy();
  });

  it('Object.create(null)로 만든 객체와 일반 객체는 내용으로 비교해야 합니다.', () => {
    const nullProtoObj = Object.assign(Object.create(null), { a: 1 });

    expect(isEqual(nullProtoObj, { a: 1 })).toBeTruthy();
    expect(isEqual({ a: 1 }, nullProtoObj)).toBeTruthy();
    expect(isEqual(nullProtoObj, { a: 2 })).toBeFalsy();
  });

  it('클래스 인스턴스와 일반 객체는 다르다고 판단해야 합니다.', () => {
    class Point {
      x = 1;
    }

    expect(isEqual(new Point(), { x: 1 })).toBeFalsy();
  });
});
