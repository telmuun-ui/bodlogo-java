// //1. ["🥩", "🌾", "🥔", "🥕", "🥬"] array iin length iig ol.
// let suuteitsaitaitsuivan = ["🥩", "🌾", "🥔", "🥕", "🥬"];

// console.log(suuteitsaitaitsuivan.length);
//2. 10 urttai number array uusge.
// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// console.log(num);
//3. 5 urttai string array uusge.
// let num = ["1", "2", "3", "4", "5"];
// console.log(num);
//4. Массивын эхний ба сүүлийн элементийг харуул. [1,2,3,4,5,6,7]
// let number = [1, 2, 3, 4, 5, 6, 7];
// let num1 = number[0];
// let num2 = number[number.length - 1];
// console.log(num1, num2);
//5. Тодорхой элемент массив дотор байгаа эсэхийг шалга. (string array, ['ford', "toyota", "mercedes", " chevrolet ", "tesla", "byd"])
// let stringArray = ["ford", "toyota", "mercedes", "chevrolet", "tesla", "byd"];
// let text = "byd";
// for (let i = 0; i < stringArray.length; i++) {
//   console.log(stringArray[i]);
//   if (stringArray[i] === text) {
//     console.log("yes", text);
//   } else {
//     console.log("No");
//   }
// }
//6 Массив дахь хамгийн их тоог ол. (number array , [1,2,3,4,5,6,7])
// let num = [1, 2, 3, 4, 9, 6, 7];
// let max = num[0];

// for (let i = 0; i < num.length; i++) {
//   if (num[i] > max) {
//     max = num[i];
//   }
// }

// console.log(max);
//7. Массив дахь хамгийн бага тоог ол. (number array, [1,2,3,4,5,6,7])
// let num = [1, 2, 3, 4, 9, 6, 7];
// let min = num[0];

// for (let i = 0; i < num.length; i++) {
//   if (num[i] < min) {
//     min = num[i];
//   }
// }

// console.log(min);
//8. Зөвхөн тэгш тоонуудыг шүүн гарга. (number array, [1,2,3,4,5,6,7])
// let num = [1, 2, 3, 4, 5, 6, 7];

// for (let i = 0; i < num.length; i++) {
//   if (num[i] % 2 === 0) {
//     console.log(num[i]);
//   }
// }

//9. Тодорхой тоо массив дотор хэдэн удаа орсныг тоол. (number array, [ 2,3 , 1,6,7,10,11,2] , 2 )
// let numbers = [2, 3, 1, 6, 7, 10, 11, 2];
// let count = 0;
// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] === 2) {
//     count++;
//   }
// }
// console.log(count);
//10. Бүх тоонуудыг 2 дахин үржүүлсэн шинэ массив үүсгэ. (number array, [1,2,3,4,5,6,7])
// let num = [1, 2, 3, 4, 5, 6, 7];
// let num2 = [];
// for (let i = 0; i < num.length; i++) {
//   num2[i] = num[i] * 2;
// }
// console.log(num2);
// //11. Бүх үгсийг том үсгээр (uppercase) болго. ([a, b, c, d, e ,f])
// let word = ["a", "b", "c", "d", "e", "f"];
// let uppercase = [];
// for (let i = 0; i < word.length; i++) {
//   uppercase[i] = word[i].toUpperCase();
// }
// console.log(uppercase);
// //12. Бүх үгсийг жижиг үсгээр (lowercase) болго. ([A,B,C,D,E,T,Y,I,O,F])
// let word2 = ["A", "B", "C", "D", "E", "F"];
// let lower = [];
// for (let i = 0; i < word2.length; i++) {
//   lower[i] = word2[i].toLowerCase();
// }
// console.log(lower);

// 1 “a” үсэг агуулсан үгсийн тоо ["apple", "pear", "grape", "kiwi"]
// let words = ["apple", "pear", "grape", "kiwi"];
// let count = 0;
// let alpha = "a";
// for (let i = 0; i < words.length; i++) {
//   if (words[i].includes(alpha)) {
//     count++;
//   }
// }
// console.log(count);
// 2 Эхний үгтэй ижил урттай бүх үгийг буцаа. ["hi", "to", "see", "me", "go"] -> ["hi", "to", "me", "go"]
// let word = ["hi", "to", "see", "me", "go"];
// let first = word[0].length;
// let count = [];
// let j = 0;

// for (let i = 0; i < word.length; i++) {
//   if (word[i].length === first) {
//     count[j] = word[i];
//     j++;
//   }
// }
// console.log(count);
// 3 Массив дахь хамгийн урт үгийг ол. ["apple", "banana", "kiwi"]
// let ug = ["apple", "banana", "kiwi"];
// let urt = ug[0];
// for (let i = 0; i < ug.length; i++) {
//   if (ug[i].length > urt.length) {
//     urt = ug[i];
//   }
// }
// console.log(urt);
// 4 Массив дотор байгаа "" буюу хоосон string-ийг хас. ["hi", "", "world", "", "js"]
// let massive = ["hi", "", "world", "", "js"];
// let hassan = [];
// let text = "";
// let t = 0;
// for (let i = 0; i < massive.length; i++) {
//   if (massive[i] !== text) {
//     console.log(massive[i]);
//     hassan[t] = massive[i];
//     t++;
//   }
// }
// console.log(hassan);
// // 5 Шинэ массив үүсгээд элементийг урвуу дарааллаар байрлуул. [1, 2, 3, 4]
// let num = [1, 2, 3, 4];
// let reverse = [];
// let j = 0;
// for (let i = num.length - 1; i >= 0; i--) {
//   reverse[j] = num[i];
//   j++;
// }
// console.log(reverse);
// // 6 Array-ийн элементүүдийг урвуулан бичих (let nums= [1,2,5,6,9,120])
// let num = [1, 2, 5, 6, 9, 120];
// let reverse = [];
// let j = 0;
// for (let i = num.length - 1; i >= 0; i--) {
//   reverse[j] = num[i];
//   j++;
// }
// console.log(reverse);
// // 7 Сөрөг тоонуудыг 0 болгон солино уу. (let nums = [1,2,5,6,9,120,-2,-3])
// let nums = [1, 2, 5, 6, 9, 120, -2, -3];
// let e = 0;
// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] < e) {
//     nums[i] = 0;
//   }
// }
// console.log(nums);
// 8 Тодорхой элементийн index-ийг ол. (let nums = [1,2,5,6,9,120,-2,-3], 5)
// const nums = [1, 2, 5, 6, 9, 120, -2, -3];
// let count = 0;
// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] === 5) {
//     nums = 5;
//   }
// }
// console.log(nums);
// 9 Хоёр дахь хамгийн их тоог ол.
const arr = [150, 5, 3, 7, 9, 10, 2, 33, 100];
let max = -Infinity;
let secondmax = -Infinity;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > max) {
    secondmax = max;
    max = arr[i];
  } else if (secondmax < arr[i]) {
    secondmax = arr[i];
  }
}
console.log({ max, secondmax });
// 10 Үг бүрийн эхний 3 үсгийг агуулсан шинэ массив үүсгэ.
// 11 Массив дахь бүх үгний нийт тэмдэгтийн тоог тоол.
