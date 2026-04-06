// ========== Задание 6.4 — поле крестики-нолики в консоли ==========
const size = 3;
let field = '';
for (let row = 0; row < size; row += 1) {
  const cells = [];
  for (let col = 0; col < size; col += 1) {
    cells.push((row + col) % 2 === 0 ? 'x' : 'o');
  }
  field += cells.join(' ') + (row < size - 1 ? '\n' : '');
}
console.log(field);