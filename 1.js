// ========== Задание 6.1 — палиндром ==========
function isPalindrome(str) {
    const normalized = str.toLowerCase().replace(/\s+/g, '');
    const reversed = normalized.split('').reverse().join('');
    return normalized === reversed;
  }
  
  function checkPalindrome(word) {
    if (isPalindrome(word)) {
      console.log(`Слово ${word} является палиндромом`);
    } else {
      console.log(`Слово ${word} не является палиндромом`);
    }
  }
  
  checkPalindrome('Довод');
  checkPalindrome('Сантимент');``