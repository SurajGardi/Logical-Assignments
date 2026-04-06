// 8. Find the maximum frequency character in string.

function maxFrequencyChar(str) {
    let freq = {};
    let maxChar = '';
    let maxCount = 0;

    for (let ch of str) {
        freq[ch] = (freq[ch] || 0) + 1;

        if (freq[ch] > maxCount) {
            maxCount = freq[ch];
            maxChar = ch;
        }
    }

    return { character: maxChar, count: maxCount };
}

// Example
let input = "javascript";
let result = maxFrequencyChar(input);

console.log("Maximum Frequency Character:", result.character);
console.log("Frequency:", result.count);

// Output :

// Maximum Frequency Character: a
// Frequency: 2
