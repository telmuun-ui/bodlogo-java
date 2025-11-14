// 1. Тооны цифрийн нийлбэрийг олох. (let n = 1234)
// let num = 1234;
// let sum = 0;
// while (num > 0) {
//   const last = num % 10;
//   sum += last;
//   num = Math.floor(num / 10);
// }
// console.log(sum);
// 2. Тоог урвуулан бичих (let num = 12345 -> 54321)
// let num = 12345;
// let reversed = 0;

// while (num > 0) {
//   let digit = num % 10;
//   reversed = reversed * 10 + digit;
//   num = Math.floor(num / 10);
// }
// console.log(reversed);

// 3. Цифрийн тоо ол (let a = 98765 -> 5)
// let a = 98765;
// let count = 0;

// while (a > 0) {
//   a = Math.floor(a / 10);
//   count++;
// }

// console.log(count);

// 4. Зэрэг (power) бодох (let base = 3; let exp = 4
// let base = 3;
// let exp = 4;
// let power = 1;
// let i = 0;
// while (exp > i) {
//   power = base ** exp;
//   i++;
// }
// console.log(power);
// 5. Палиндром тоо эсэхийг шалгах (let num = 1221)
// let num = "1221";
// let urt = num.length;
// let i = 0;
// let isPal = true;

// while (i < urt) {
//   const first = num[i];
//   const last = num[urt - 1 - i];

//   if (first !== last) {
//     isPal = false;
//     break;
//   }

//   i++;
// }

// console.log(isPal);

// 6. Фибоначчийн дараалал  (let n1 = 0, n2 = 1, n = 7, i = 0;)
// let n1 = 0,
//   n2 = 1,
//   n = 7,
//   i = 0;
// console.log(n1);
// console.log(n2);
// while (i < n - 2) {
//   let next = n1 + n2;
//   console.log(next);
//   n1 = n2;
//   n2 = next;
//   i++;
// }
// 7. Факториал олох (let num1 = 5;)
// let num1 = 5;
// let fac = 1;
// let i = 1;
// while (i <= num1) {
//   fac = fac * i;
//   i++;
// }
// console.log(fac);
// Do while

// 1–10 хооронд тоо авах (Math.random -> 1-100)
let too;
do {
  too = Math.floor(Math.random() * 100) + 1;
} while (too > 10);

console.log(too);

// Сөрөг input орох хүртэл нийлбэр гаргах (let sum3 = 0; let input = 5;)
let sum3 = 0;
let input = 5;
while (input > 0) {
  sum3 += input;
  input--;
}
console.log(sum3);
// 3-ийн хүрд хэвлэх
// let value = 3;
// let i = 1;
// do {
//   console.log(`${value} * ${i} = ${value * i}`);
//   i++;
// } while (i <= 10);

// Үгийн эгшиг тоолох (let word = "mongolia”,  let vowels = "aeiou") includes ашиглах, prompt ашиглах
// Нууц үг шалгах (3 оролдлого) (letx password = "your name“, let attempt; let tries = 0; const maxTries = 3;) prompt ашиглах
// let password = "Telmuun";
// let attempt;
// let tries = 0;
// const maxTries = 3;

// while (tries < maxTries) {
//   attempt = prompt("Нууц үгээ оруулна уу:");
//   tries++;

//   if (attempt === password) {
//     console.log("Амжилттай нэвтэрлээ!");
//     break;
//   } else {
//     console.log(`Нууц үг буруу! ${maxTries - tries} оролдлого үлдсэн.`);
//   }
// }

// if (tries === maxTries && attempt !== password) {
//   console.log("Та нэвтрэх оролдлогоо хасууллаа!");
// }
