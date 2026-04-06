// ========== Задание 7.3 — filter и map ==========
const users = [
  { name: 'Анна', age: 17 },
  { name: 'Пётр', age: 22 },
  { name: 'Мария', age: 18 },
  { name: 'Олег', age: 15 },
];

const adults = users.filter((user) => user.age >= 18);
const adultNames = adults.map((user) => user.name);

console.log(adults);
console.log(adultNames);
