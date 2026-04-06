// 10. Program for linear search.

// Array to search in
let arr = [10, 25, 30, 45, 60, 75];

// Element to search
let target = 45;

// Linear Search
let found = false;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        console.log("Element found at index:", i);
        found = true;
        break;
    }
}

if (!found) {
    console.log("Element not found");
}

// Output :

// Element found at index: 3
