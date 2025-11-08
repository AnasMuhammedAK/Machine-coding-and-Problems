console.log(isPrime(7));

function isPrime(number) {
  if (num <= 1) return false;
  for (let i = 2; i < number; i++) {
    if (number % i === 0) return false;
  }
  return true;
}
