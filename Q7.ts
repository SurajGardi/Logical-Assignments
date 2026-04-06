// 7. Adding and subtracting matrices in javascript.

let A = [
    [1, 2, 3],
    [4, 5, 6]
];

let B = [
    [7, 8, 9],
    [1, 2, 3]
];

// Check if matrices have same dimensions
if (
    A.length !== B.length ||
    A[0].length !== B[0].length
) {
    console.log("Matrix operation not possible. Dimensions do not match.");
} else {
    let add = [];
    let sub = [];

    for (let i = 0; i < A.length; i++) {
        add[i] = [];
        sub[i] = [];
        for (let j = 0; j < A[0].length; j++) {
            add[i][j] = A[i][j] + B[i][j];
            sub[i][j] = A[i][j] - B[i][j];
        }
    }

    console.log("Matrix Addition:");
    console.log(add);

    console.log("Matrix Subtraction:");
    console.log(sub);
}


// Output :

// Matrix Addition:
// [ [ 8, 10, 12 ], [ 5, 7, 9 ] ]
// Matrix Subtraction:
// [ [ -6, -6, -6 ], [ 3, 3, 3 ] ]