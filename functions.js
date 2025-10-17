
function capitalize(string) {
    if (typeof string !== 'string' || string === 0) {
        return "Please enter a string"
    }
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function reverseString(string) {
    const copyString = string.split('');
    const reverseString = copyString.reverse();
    return reverseString.join("");
}

const calculator = {
    multipy: function (a, b) {
        return a * b;
    },

    divide: function (a, b) {
        if (b === 0) {
            return "Infinity"
        }
        return a / b;
    },

    add: function (a, b) {
        return a + b;
    },

    subtract: function (a, b) {
        return a - b;
    }
}

function caeserCipher(text, key) {
    let result = '';
    let lowerCase = 'abcdefghijklmnopqrstuvwxyz';
    let upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    for (let i = 0; i < text.length; i++) {
        let character = text[i];

        if (lowerCase.includes(character)) {
            let currPos = lowerCase.indexOf(character);
            let newPos = (currPos + key) % 26;
            if (newPos < 0) newPos += 26;
            result += lowerCase[newPos];
        }
        else if (upperCase.includes(character)) {
            let currPos = upperCase.indexOf(character);
            let newPos = (currPos + key) % 26;
            if (newPos < 0) newPos += 26;
            result += upperCase[newPos];
        }
        else {
            result += character;
        }
    }

    return result;
}

function analyseArray(arr) {
    const length = arr.length

    if (length === 0) {
        return null;
    }

    const sum = arr.reduce((acc, cur) => acc + cur, 0);

    return {
        average: sum / length,
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: length
    }
}

export { capitalize, reverseString, calculator, caeserCipher, analyseArray }