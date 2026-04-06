// 9. Sort below object by keys.

// Given object
let myDict = {
    'Ashwin': 100,
    'rakesh': 9,
    'Ravindra': 25,
    'yash': 200,
    'sai': 32
};

// Get keys and sort them
let keys = Object.keys(myDict);
keys.sort();

// Create new sorted object
let sortedDict = {};

for (let key of keys) {
    sortedDict[key] = myDict[key];
}

// Print result
console.log("Sorted Object by Keys:");
console.log(sortedDict);


// Output :

// Sorted Object by Keys:
// { Ashwin: 100, Ravindra: 25, rakesh: 9, sai: 32, yash: 200 }