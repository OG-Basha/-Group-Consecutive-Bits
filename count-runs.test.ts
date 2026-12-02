import { expect, test } from 'vitest';
import { countRuns } from './count-runs';

test('counts consecutive bits in input order', () => {
    expect(countRuns('111001')).toEqual([
        { bit: '1', count: 3 },
        { bit: '0', count: 2 },
        { bit: '1', count: 1 },
    ]);
});

test("groups identical bits string", () => {
    expect(countRuns("0000")).toEqual([{bit: "0", count: 4}]);
});

test("groups alternating bits string", () => {
    expect(countRuns("1010")).toEqual([{bit: "1", count: 1}, {bit: "0", count: 1}, {bit: "1", count: 1}, {bit: "0", count: 1}]);
} );

test("groups signle bit string", () => {
    expect(countRuns("1")).toEqual([{bit: "1", count: 1}]);
});

test("gives empty array to empty string", () => {
    expect(countRuns("")).toEqual([]);
});