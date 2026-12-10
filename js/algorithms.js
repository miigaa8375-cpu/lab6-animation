// Лаб 9: алгоритмын 8 функц

function sumTo(n) {
  if (n < 1 || n !== Math.floor(n)) return 0;
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
}

function factorial(n) {
  if (n < 0 || n !== Math.floor(n)) return null;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function isPrime(n) {
  if (n < 2 || n !== Math.floor(n)) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fizzBuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i);
  }
  return result;
}

function countVowels(value) {
  const vowels = "aeiouаеёиоуыэюяөүAEIOUАЕЁИОУЫЭЮЯӨҮ";
  let count = 0;
  for (let i = 0; i < value.length; i++) {
    for (let j = 0; j < vowels.length; j++) {
      if (value[i] === vowels[j]) {
        count++;
        break;
      }
    }
  }
  return count;
}

function isPalindrome(value) {
  let left = 0;
  let right = value.length - 1;
  while (left < right) {
    const a = value[left].toLowerCase();
    const b = value[right].toLowerCase();
    if (a === " " || a === "," || a === "." || a === "!" || a === "?") {
      left++;
      continue;
    }
    if (b === " " || b === "," || b === "." || b === "!" || b === "?") {
      right--;
      continue;
    }
    if (a !== b) return false;
    left++;
    right--;
  }
  return true;
}

function maxOf(numbers) {
  if (numbers.length === 0) return null;
  let maximum = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > maximum) maximum = numbers[i];
  }
  return maximum;
}

function digitSum(number) {
  let n = Math.abs(Math.trunc(number));
  let sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}

// Хувьсагч, төрөл, хөрвүүлэлтийн жижиг туршилт
const labValues = [
  { утга: 25, төрөл: typeof 25 },
  { утга: "JavaScript", төрөл: typeof "JavaScript" },
  { утга: true, төрөл: typeof true },
  { утга: null, төрөл: typeof null },
  { утга: Number("12"), төрөл: typeof Number("12") }
];
console.table(labValues);
console.log("0.1 + 0.2 =", 0.1 + 0.2);
console.log("Төрөл шалгах:", typeof "Сайн байна уу", typeof 100, typeof false);
