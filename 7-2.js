// ========== Задание 7.2 — apply ==========
function calculate(a, b, operator) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return a / b;
    default:
      return NaN;
  }
}

const calcContext = { a: 2, b: 3, operator: '+' };

const result = calculate.apply(calcContext, [2, 3, '+']);
console.log(result);
