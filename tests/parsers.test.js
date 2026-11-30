import { parsearNumeros } from '../js/operations/utils/parsers.js';

describe('parsearNumeros', () => {
    test('parses integer operands into [value, decimals] tuples', () => {
        expect(parsearNumeros('12+34', '+')).toEqual([
            ['12', 0],
            ['34', 0]
        ]);
    });

    test('parses decimal operands and strips leading zeros', () => {
        expect(parsearNumeros('12,3+04,567', '+')).toEqual([
            ['123', 1],
            ['4567', 3]
        ]);
    });

    test('normalizes zero-only and leading-comma operands', () => {
        expect(parsearNumeros('000+,5', '+')).toEqual([
            ['0', 0],
            ['05', 1]
        ]);
        expect(parsearNumeros(',25+0,75', '+')).toEqual([
            ['025', 2],
            ['075', 2]
        ]);
    });

    test('parses operands separated by other binary operators', () => {
        expect(parsearNumeros('100-25', '-')).toEqual([
            ['100', 0],
            ['25', 0]
        ]);
        expect(parsearNumeros('2,5x4', 'x')).toEqual([
            ['25', 1],
            ['4', 0]
        ]);
        expect(parsearNumeros('144/12', '/')).toEqual([
            ['144', 0],
            ['12', 0]
        ]);
    });
});
