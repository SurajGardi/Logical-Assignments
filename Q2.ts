// 2. Print Star Patterns

const rows = 5;

for (let i = 1; i <= rows; i++) {
  let line = "";

  // spaces for centering
  for (let space = 1; space <= rows - i; space++) {
    line += " ";
  }

  // odd number of stars: 1, 3, 5, 7, 9
  for (let star = 1; star <= (2 * i - 1); star++) {
    line += "*";
  }

  console.log(line);
}
console.log("_________________________________________________________________________________-");
const rows1=5
////////////////////////////////////////////////////
for (let i = 0; i <= rows1; i++) {
  let line = "";

  // spaces for centering
  for (let space = 1; space <= rows1 - i; space++) {
    line += "* ";
  }

  console.log(line);
}
console.log("_________________________________________________________________________________-");
const rows2=5
////////////////////////////////////////////////////
for (let i = rows2; i >= 0; i--) {
  let line = "";

  // spaces for centering
  for (let space = 1; space <= rows2 - i; space++) {
    line += "* ";
  }

  console.log(line);
}


// Output :

//     *
//    ***
//   *****
//  *******
// *********
// _________________________________________________________________________________-
// * * * * *
// * * * *
// * * *
// * *
// *

// _________________________________________________________________________________-

// *
// * *
// * * *
// * * * *
// * * * * *