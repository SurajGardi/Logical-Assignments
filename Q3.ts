// 3. Find prime numbers in the given range. Save in separate arrays.

function isPrime(num: number): boolean {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

function findPrimes(start: number, end: number): number[] {
  const primeArray: number[] = [];

  for (let i = start; i <= end; i++) {
    if (isPrime(i)) {
      primeArray.push(i);
    }
  }

  return primeArray;
}

// Example usage
const start = 1;
const end = 50;

const primes = findPrimes(start, end);
console.log("Prime Numbers:", primes);


// Output :

// Prime Numbers: [
//    2,  3,  5,  7, 11, 13,
//   17, 19, 23, 29, 31, 37,
//   41, 43, 47
// ]