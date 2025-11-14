//1. const text = "JavaScript"; svvliin characteriin indexiig ol.
// const findText = (text) => {
//   const textLength = text.length - 1;
//   console.log(textLength);
//   const result = text.indexOf(textLength);
//   return result;
// };
// const hariu = findText("Javascript");
// console.log(hariu);

// //2. const letter = "A"; ascii table deerh codiig ol.
// const acsii = (text) => {
//   return text.charCodeAt(0);
// };

// console.log(acsii("A"));
//3. const str = "JavaScript"; Script gedeg vgiig salgaj aw
// const sal = (text) => {
//   return text.split("Script");
// };
// console.log(sal("JavaScript"));
// //4. const sentence = "I like cats"; cats gdeg ugiig dogs oor solino uu.
// const repText = (text) => {
//   return text.replace("cats", "dogs");
// };
// console.log(repText("I like cats"));
// //5. const msg = "wow wow wow"; wow gdeg ugiig haha bolgoj solino uu.
// const msg = (text) => {
//   return text.replaceAll("wow", "haha");
// };
// console.log(msg("wow wow wow"));
// //6. const sentence = "apple,banana,orange"; , aar ni salgana uu.
// const sen = (text) => {
//   return text.split(",");
// };
// console.log(sen("apple,banana,orange"));
// //7. const email = "sumiya@gmail.com"; email esehiig shalga.
// const email = "sumiya@gmail.com";

// const checkEmail = (text) => {
//   if (text.includes("@") && text.includes(".")) {
//     return "Имэйл байна";
//   } else {
//     return "Имэйл биш байна";
//   }
// };

// console.log(checkEmail(email));

//8. const laugh = "haha"; 5 udaa dawtaj shine string uusge.

// const laugh = (text) => {
//   return text.repeat(5);
// };
// const newstr = laugh("haha");
// console.log(newstr);
// //9. const msg = "apple ++++ banana  ++++apple"; msg ees  "apple banana apple" gsen string vvsge.
// const msg = (text) => {
//   return text.split("++++").join("").trim();
// };
// console.log(msg("apple ++++ banana  ++++apple"));
// //10. const text = "javascript"; ehnii usgiin UpperCase bolgo.
// const up = (text) => {
//   return text.toUpperCase();
// };
// console.log(up("javascript"));
// 1. Өөрийн дуртай 5 жимсний жагсаалт үүсгээд, хамгийн эхний болон хамгийн сүүлийн жимсийг хэвлэ.
// const fruits = ["apple", "banana", "mango", "orange", "grape"];

// console.log("Эхний жимс:", fruits[0]);
// console.log("Сүүлийн жимс:", fruits[fruits.length - 1]);

// 2.['apple', 'banana'] массивын төгсгөлд 'mango' нэм.
// const fruits = ["apple", "banana"];
// fruits.push("mango");

// console.log(fruits);

// 3. [1, 2, 3, 4] массиваас сүүлийн элементийг pop() ашиглан устга.
// const num = [1, 2, 3, 4];
// num.pop(3);
// console.log(num);
// 4. [10, 20, 30] массивын эхэнд 5 нэм.
// const num = [10, 20, 30];
// num.unshift(5);
// console.log(num);
// 5. [100, 200, 300] массиваас эхний элементийг shift() ашиглан устга.
// const num = [10, 20, 30];
// num.shift(0);
// console.log(num);
// // 6 [1, 2, 3] ба [4, 5, 6] массивуудыг нэгтгэж шинэ массив үүсгэ.
// const massiv = [1, 2, 3];
// const massiv2 = [4, 5, 6];
// const massiv3 = massiv.concat(massiv2);
// console.log(massiv3);
// // 7 ['apple', 'banana', 'orange'] массив дотор 'banana' байгаа эсэхийг шалга.
// const fruits = ["apple", "banana", "orange"];

// if (fruits.includes("banana")) {
//   console.log("banana байна");
// } else {
//   console.log("banana байхгүй");
// }

// // 8 ['cat', 'dog', 'bird'] массив дотор 'dog' хэддэх индекст байгааг ол.
// const ani = ["cat", "dog", "bird"];
// const index = ani.indexOf("dog");
// console.log(index);
// // 9 ['I', 'love', 'JavaScript'] массивыг join() ашиглан нэг мөр болгон холбож хэвлэ.
// const text = ["I", "love", "JavaScript"];
// const yee = text.join(" ");
// console.log(yee);
// // 10. [10, 20, 30, 40, 50] массиваас эхний 3 элементийг slice() ашиглан аваад шинэ массив үүсгэ.
// const numbers = [10, 20, 30, 40, 50];

// эхний 3 элементийг авах (индекс 0-ээс 3 хүртэл, 3 багтаахгүй)
// const firstThree = numbers.slice(0, 3);

// console.log(firstThree);

//11 [1, 2, 3, 4] массиваас хоёр дахь элементийг splice() ашиглан устга.
// const num = [1, 2, 3, 4];
// num.splice(1, 1);
// console.log(num);
// 12 [1, 2, 3, 4, 5] массивыг reverse() ашиглан урвуугаар эргүүл.
// const num = [1, 2, 3, 4, 5];
// num.reverse();
// console.log(num);
// // 13 ['banana', 'apple', 'cherry'] массивыг sort() ашиглан үсгийн дарааллаар эрэмбэл.
// const fruits = ["banana", "apple", "cherry"];
// fruits.sort();
// console.log(fruits);
// // 14  Өгөгдсөн хувьсагч массив мөн эсэхийг Array.isArray() ашиглан шалга.
// const arr = ["banana"];
// console.log(Array.isArray(arr));
// //15 ['red', 'blue', 'green'] массивын нийт уртыг хэвлэ.
// const color = ["red", "blue", "green"];

// console.log(color.length);
// [10, 20, 30] массивын дундах элемент (20)-ийг 25 болгож солино уу.
// const num = [10, 20, 30];
// num[1] = 25;
// console.log(num);
// // ['HTML', 'CSS'] ба ['JavaScript', 'React'] массивуудыг нэгтгээд нийт хэдэн элементтэй болохыг хэвлэ.
// const arr1 = ["HTML", "CSS"];
// const arr2 = ["JavaScript", "React"];

// const combined = arr1.concat(arr2);

// console.log(combined.length);

// [1, 2, 3, 4, 5] массиваас сүүлийн 2 элементийг splice() ашиглан устга.
// const num = [1, 2, 3, 4, 5];
// num.splice(3);
// console.log(num);
// [5, 10, 15, 20] массиваас гурав дахь элементийг splice() ашиглан хас.
// const num = [5, 10, 15, 20];
// num.splice(2, 1);
// console.log(num);
// [100, 200, 300] массиваас 200 байгаа эсэхийг шалгаад, байвал “байна”, байхгүй бол “байхгүй” гэж хэвлэ.
// const num = [100, 200, 300];

// if (num.includes(200)) {
//   console.log("байна");
// } else {
//   console.log("байхгүй");
// }
// Хүний нэр, нас, хот гэсэн 3 properties объект үүсгэ.
// const person = {
//   name: "Telmuun",
//   age: 22,
//   city: "Ulaanbaatar",
// };

// console.log(person);

// Объект дотор байгаа name шинж чанарын утгыг хэвлэ.
// const person = {
//   name: "Telmuun",
//   age: 22,
//   city: "Ulaanbaatar",
// };

// console.log(person.name);
// person.age утгыг шинэчлээд 30 болго.
// const person = {
//   name: "Telmuun",
//   age: 22,
//   city: "Ulaanbaatar",
// };
// person.age = 30;
// console.log(person);
// person объектод шинэ job шинж чанар нэмээд 'developer' гэж оноо.
// const person = {
//   name: "Telmuun",
//   age: 22,
//   city: "Ulaanbaatar",
// };
// person.age = 30;
// const newjob = Object.assign({}, person, { job: "developer" });

// console.log(newjob);
// // delete ашиглан person объектын city propertyg устга.
// const person = {
//   name: "Telmuun",
//   age: 22,
//   city: "Ulaanbaatar",
// };
// person.age = 30;
// const newjob = Object.assign({}, person, { job: "developer" });
// delete console.log(newjob);
// Хоёр объект (user1, user2)-ийг Object.assign() ашиглан нэгтгэ.
// const user1 = {
//   ah: "Telmuun",
// };

// const user2 = {
//   duu: "Anand",
// };

// const users = Object.assign({}, user1, user2);

// console.log(users);

// Object.keys() ашиглан объектын бүх түлхүүрүүдийг массив болгон ав.
// const person = {
//   name: "Telmuun",
//   age: 30,
//   city: "Ulaanbaatar",
// };
// const keys = Object.keys(person);

// console.log(keys);

// Object.values() ашиглан бүх утгуудыг массив болгон ав.
// const person = {
//   name: "Telmuun",
//   age: 30,
//   city: "Ulaanbaatar",
// };
// const value = Object.values(person);

// console.log(value);
// Object.entries() ашиглан түлхүүр-утгын хосуудыг массив болгон ав.
// const person = {
//   name: "Telmuun",
//   age: 30,
//   city: "Ulaanbaatar",
// };
// const enter = Object.entries(person);
// console.log(enter);
// Объект дотор тодорхой түлхүүр ("email") байгаа эсэхийг 'email' in user хэлбэрээр шалга.
// const person = {
//   name: "Telmuun",
//   age: 30,
//   city: "Ulaanbaatar",
//   email: "telmune@gmail.com",
// };
// if ("email" in person) {
//   const email = person.email;
//   if (email.includes("@") && email.includes(".")) {
//     console.log("email in user");
//   }
// }
// for...in давталт ашиглан объектын бүх түлхүүр болон утгуудыг хэвлэ.
// const person = {
//   name: "Telmuun",
//   age: 30,
//   city: "Ulaanbaatar",
//   email: "telmune@gmail.com",
// };

// // for...in давталт
// for (const key in person) {
//   console.log(key + ": " + person[key]);
// }

// Object.freeze() ашиглан объектын утгыг өөрчлөх боломжгүй болгож оролдоод турш.
// const person = {
//   name: "Telmuun",
//   age: 30,
// };
// Object.freeze(person);

// person.age = 35;
// person.city = "Ulaanbaatar";

// console.log(person);

// Хоёр объектын утгуудыг spread (...) ашиглан нэг шинэ объект үүсгэ.
const person = {
  name: "Telmuun",
  age: 30,
};
console.log({ ...person, age: "ub" });
// Хоосон объект үүсгээд дараалан өөрийн хүссэн 3 properties g  нэм.
// Нэг объектын тодорхой утгыг өөр объект руу хуулах (clone) үйлдэл хийгээрэй.
// Объектын бүх түлхүүрийг length-ээр тоол.
// Object.hasOwnProperty() ашиглан user объектод password байгаа эсэхийг шалга.
// JSON.stringify() ашиглан объектоо string болгон хөрвүүл.
// JSON.parse() ашиглан string-ийг буцааж объект болгож хөрвүүл.
