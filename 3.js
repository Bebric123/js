// ========== Задание 6.3 — массив от 0 до n ==========
function arrayFromZeroTo(n) {
    const rangeArr = [];
    for (let i = 0; i <= n; i += 1) {
      rangeArr.push(i);
    }
    return rangeArr;
  }
  
  const userNumber = Number(
    typeof prompt === 'function'
      ? prompt('Введите число:')
      : (typeof process !== 'undefined' && process.argv[2] !== undefined
          ? process.argv[2]
          : '5')
  );
  console.log(arrayFromZeroTo(userNumber));