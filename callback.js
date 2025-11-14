//1. greet(name, callback) — “Hello, [name]!” гэж хэвлээд дараа нь callback-ийг дууд.
// const greet = (name, callback) => {
//   console.log(`Hello, ${name}!`);
//   callback();
// };
// const printHello = () => {
//   console.log("hellooo");
// };
// greet("Telmuun", printHello);
//2. add(a, b, callback) — 2 тоог нийлүүлээд үр дүнг callback-р буцаа.
// const secondFunction = (a, b, callback) => {
//   const templateString = `${a}, ${b}`;
//   callback(templateString);
// };
// const print = (text) => {
//   console.log(text);
// };
// secondFunction(1, 2, print);
//3. processUserInput(callback) — хэрэглэгчийн оруулсан утгыг (prompt гэж төсөөлөөд) callback-д дамжуул.
// const print = (text) => {
//   console.log(text);
// };

// const processUserInput = (callback) => {
//   const input = "Telmuun";

//   callback(input);
// };

// processUserInput(print);
//4. calculateSquare(num, callback) — тооны квадратыг тооцоод callback-д дамжуул.
// const calculateSquare = (num, callback) =>{
//     const square = num * num;
//     callback(square);
// };
// const  print = (result) =>{
//     console.log(print);
// };
// calculateSquare(print);
//5. sayGoodbye(callback) — “Goodbye!” гэж хэвлээд дараа нь callback-г ажиллуул.
// const sayGoodbye = (text, callback) => {
//   console.log(`Goodbye, ${text}!`);
//   callback(text);
// };
// const print = () => {
//   console.log("callback ajillaa");
// };
// sayGoodbye("Telmuun", print);
//6. printMessage(callback) — 2 секунд хүлээгээд callback-г ажиллуул.
// const printMessage = (callback, text) => {
//   setTimeout(() => {
//     callback("AJilsan gej bodoj baina uu");
//   }, 2000);
// };
// const print = (text) => {
//   console.log(text);
// };
// printMessage(print, "tiimee");
//7. displaySum(a, b, callback) — нийлбэрийг тооцоод callback ашиглан хэвлэ.
// const displaySum = (a, b, callback) => {
//   const niilber = a + b;
//   callback(niilber);
// };
// const print = (result) => {
//   console.log(result);
// };
// displaySum(2, 3, print);
//8. checkEven(num, callback) — тоо тэгш эсэхийг шалгаад үр дүнг callback-д өг.
// const checkEven = (num, callback) => {
//   const iseven = num % 2 === 0;
//   callback(iseven);
// };
// const print = (result) => {
//   if (result) {
//     console.log("tegsh");
//   } else {
//     console.log("sondgoi");
//   }
// };
// checkEven(8, print);
// checkEven(9, print);
//9. fetchData(callback) — setTimeout ашиглан өгөгдөл татаж байгаа мэт дүр эсгээд callback-д хуурамч дата өг.
// const fetchData = (callback) => {
//   setTimeout(() => {
//     callback("amjilttai medeelel awlaa");
//   }, 2000);
// };
// const print = (text) => {
//   console.log(text);
// };
// fetchData(print);
//10. showAlert(callback) — confirm("Continue?") true бол callback-г ажиллуул.
const showAlert = (callback) => {
  const confirm = "Continue?";
  callback(confirm);
};
const print = (result) => {
  if (result) {
    console.log("true");
  } else {
    console.log("false");
  }
};
//11. repeatThreeTimes(callback) — callback-г 3 удаа ажиллуул.
//12. printArray(arr, callback) — массивын элемент бүрт callback-г ажиллуул.
//13. getLength(str, callback) — string-ийн уртыг callback-р буцаа.
//14. toUpperCase(str, callback) — үгийг том үсэг болгон callback-д өг.
//15. randomNumber(callback) — 1–10 хооронд санамсаргүй тоо гаргаад callback-д өг.
