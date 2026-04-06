// ========== Задание 7.5 — уникальные числа по возрастанию ==========
function uniqueSortedNumbers(numbers) {
  return [...new Set(numbers)].sort((a, b) => a - b);
}

console.log(uniqueSortedNumbers([3, 1, 2, 2, 1, 5, 4, 5]));
