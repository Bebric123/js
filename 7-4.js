// ========== Задание 7.4 — bind ==========
function setFullName(fullName) {
  this.fullName = fullName;
}

const person = {
  name: 'Иван',
  age: 25,
};

const setPersonFullName = setFullName.bind(person);

setPersonFullName('John Smith');
console.log(person.fullName);
