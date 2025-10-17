import { capitalize, reverseString, calculator, caeserCipher, analyseArray } from "./functions";

describe('string functions', () => {
    test('capitalize function', () => {
        expect(capitalize('hello world')).toBe('Hello world')
        expect(capitalize('john')).toBe('John')
        expect(capitalize('toronto')).toBe('Toronto')
    })

    test('reverse function', () => {
        expect(reverseString('hello world')).toBe('dlrow olleh')
        expect(reverseString('John')).toBe('nhoJ')
        expect(reverseString('Doe')).toBe('eoD')
    })
})

describe('math function', () => {
    test('mulipy function working properly', () => {
        expect(calculator.multipy(4, 2)).toBe(8)
        expect(calculator.multipy(5, 5)).toBe(25)
    })

    test('division function working properly', () => {
        expect(calculator.divide(4, 2)).toBe(2)
        expect(calculator.divide(25, 5)).toBe(5)
        expect(calculator.divide(5, 0)).toBe("Infinity")
    })

    test('addition function working properly', () => {
        expect(calculator.add(4, 2)).toBe(6)
        expect(calculator.add(5, 5)).toBe(10)
    })

    test('subtraction function working properly', () => {
        expect(calculator.subtract(4, 2)).toBe(2)
        expect(calculator.subtract(10, 5)).toBe(5)
    })
})

describe('ceaser functions', () => {
    test('testing a shift factor of 3', () => {
        expect(caeserCipher('xyz', 3)).toBe('abc')
        expect(caeserCipher('Hello world!', 3)).toBe('Khoor zruog!')
        expect(caeserCipher('Dave', 3)).toBe('Gdyh')
    })
})

describe('Analyze funtion', () => {
    test('checking for average', () => {
        expect(analyseArray([1, 8, 3, 4, 2, 6]).average).toBe(4)
    })

    test('checking for min value', () => {
        expect(analyseArray([1, 8, 3, 4, 2, 6]).min).toBe(1)
    })

    test('checking for max value', () => {
        expect(analyseArray([1, 8, 3, 4, 2, 6]).max).toBe(8)
    })

    test('checking for length of array', () => {
        expect(analyseArray([1, 8, 3, 4, 2, 6]).length).toBe(6)
    })

    test('checking for object result ', () => {
        expect(analyseArray([1, 8, 3, 4, 2, 6])).toStrictEqual({
            average: 4,
            min: 1,
            max: 8,
            length: 6
        })
    })
})