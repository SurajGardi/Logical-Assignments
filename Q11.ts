// 11. Program for insertion sort.

// Array to be sorted
let arr = [5, 3, 8, 4, 2];

// Insertion Sort
for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
    }

    arr[j + 1] = key;
}

// Print sorted array
console.log("Sorted Array:");
console.log(arr);


// Output :

// Sorted Array:
// [ 2, 3, 4, 5, 8 ]