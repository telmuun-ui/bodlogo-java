// 1 false-г true болгох массив үүсгээрэй. booleans = [false, false, true, true]
// const booleans = [false, false, true, true];
// for (let i = 0; i < booleans.length; i++) {
//   if (booleans[i] === false) {
//     booleans[i] = true;
//   }
// }
// console.log(booleans);
// // 2 Бүх оюутны насны нийлбэрийг ол. students = [{name: "Бат", age: 20}, {name: "Сара", age: 22}]
// const students = [
//   { name: "Бат", age: 20 },
//   { name: "Сара", age: 22 },
// ];
// let niilber = 0;
// for (let i = 0; i < students.length; i++) {
//   niilber = niilber + students[i].age;
// }
// console.log(niilber);
// // 3 600-с их үнэтэй бүтээгдэхүүнийг хэвлэ. products = [{title: "Уут", price: 500}, {title: "Сав", price: 800}]
// const products = [
//   { title: "Уут", price: 500 },
//   { title: "Сав", price: 800 },
// ];
// let une = 0;
// for (let i = 0; i < products.length; i++) {
//   if (products[i].price > 600) {
//     console.log(products[i].price);
//   }
// }

// // 4 Бүх ажилтны нэрийг хэвлэ. employees = [{name: "Амгалан", department: "IT"}, {name: "Номин", department: "HR"}]
// const employees = [
//   { name: "Амгалан", department: "IT" },
//   { name: "Номин", department: "HR" },
// ];
// for (let i = 0; i < employees.length; i++) {
//   console.log(employees[i].name);
// }
// 5 Хамгийн их хуудастай номыг ол. books = [{title: "Монгол түүх", pages: 120}, {title: "Газар зүй", pages: 150}]
// const book = [
//   { title: "Монгол түүх", pages: 120 },
//   { title: "Газар зүй", pages: 150 },
// ];
// let max = book[0].pages;
// for (let i = 0; i < book.length; i++) {
//   if (book[1].pages > max) {
//     max = book[1].pages;
//   }
// }
// console.log(max);
// 6 90-с их оноотой оюутны нэрийг хэвлэ. students = [{name: "Бат", score: 85}, {name: "Сара", score: 92}]
// const students = [
//   { name: "Бат", score: 85 },
//   { name: "Сара", score: 92 },
// ];
// for (let i = 0; i < students.length; i++) {
//   if (students[i].score > 90) {
//     console.log(students[i].score);
//   }
// }
// 7 stock нь 0 биш бүтээгдэхүүнийг ол. products = [{title: "Уут", stock: 5}, {title: "Сав", stock: 0}]
// const products = [
//   { title: "Уут", stock: 5 },
//   { title: "Сав", stock: 0 },
// ];
// for (let i = 0; i < products.length; i++) {
//   if (products[i].stock > 0) {
//     console.log(products[i].stock);
//   }
// }
// // 8 Бүх цалингийн нийлбэр ол. employees = [{name: "Амгалан", salary: 1000}, {name: "Номин", salary: 1500}]
// const employees = [
//   { name: "Амгалан", salary: 1000 },
//   { name: "Номин", salary: 1500 },
// ];
// let niilber = 0;
// for (let i = 0; i < employees.length; i++) {
//   niilber = niilber + employees[i].salary;
// }
// console.log(niilber);
// 9 2005 оноос хойш хэвлэгдсэн номыг ол. books = [{title: "Монгол түүх", year: 2000}, {title: "Газар зүй", year: 2010}]
// const books = [
//   { title: "Монгол түүх", year: 2000 },
//   { title: "Газар зүй", year: 2010 },
// ];
// for (let i = 0; i < books.length; i++) {
//   if (books[i].year > 2005) {
//     console.log(books[i].year);
//   }
// }

// // 10 Насны дундажийг ол. students = [{name: "Бат", age: 20}, {name: "Сара", age: 22}]
// const students = [
//   { name: "Бат", age: 20 },
//   { name: "Сара", age: 30 },
// ];
// let dundaj = 0;
// for (let i = 0; i < students.length; i++) {
//   dundaj = dundaj + students[i].age;
// }
// console.log(dundaj / 2);
// // 11 Бүх үнэ 10%-иар нэмэгдүүлсэн шинэ array үүсгэ. products = [{title: "Уут", price: 500}, {title: "Сав", price: 800}
// const products = [
//   { title: "Уут", price: 500 },
//   { title: "Сав", price: 800 },
// ];

// for (let i = 0; i < products.length; i++) {
//   const pro = (products[i].price * 10) / 100;
//   const total = pro + products[i].price;
//   products[i].price = total;
// }
// console.log(products);
// 1 students = [{name: "Бат", math: 85, english: 90, science: 95}, {name: "Сара", math: 92, english: 88, science: 100}]
// Хамгийн өндөр үндсэн дүн (math + english + science) бүхий оюутны нэрийг ол.
// const students = [
//   { name: "Бат", math: 85, english: 90, science: 95 },
//   { name: "Сара", math: 92, english: 88, science: 100 },
// ];
// let undur = 0;
// let topStudent = "";
// for (let i = 0; i < students.length; i++) {
//   let total = students[i].math + students[i].english + students[i].science;
//   if (total > undur) {
//     undur = total;
//     topStudent = students[i].name;
//   }
// }
// console.log(topStudent);
// 2 employees = [{name: "Амгалан", salary: 1000, bonus: 200, taxRate: 0.1}, {name: "Номин", salary: 1500, bonus: 300, taxRate: 0.2}]
// Цалин + bonus - tax хамгийн их ажилтны нэрийг ол.
// const employees = [
//   { name: "Амгалан", salary: 1000, bonus: 200, taxRate: 0.1 },
//   { name: "Номин", salary: 1500, bonus: 300, taxRate: 0.2 },
// ];
// let max = 0;
// let topemployer = "";
// for (let i = 0; i < employees.length; i++) {
//   let total = employees[i].salary + employees[i].bonus + employees[i].taxRate;
//   if (total > max) {
//     umax = total;
//     topemployer = employees[i].name;
//   }
// }
// console.log(topemployer);
// 3 products = [{title: "Уут", price: 500, sold: 10, discount: 0.1}, {title: "Сав", price: 800, sold: 5, discount: 0.2}]
// Борлуулалтын нийт орлого (price * sold * (1 - discount)) хамгийн их бүтээгдэхүүнийг ол.
// const products = [
//   { title: "Уут", price: 500, sold: 10, discount: 0.1 },
//   { title: "Сав", price: 800, sold: 5, discount: 0.2 },
// ];

// let maxIncome = 0;
// let topProduct = "";

// for (let i = 0; i < products.length; i++) {
//   let income =
//     products[i].price * products[i].sold * (1 - products[i].discount);

//   if (income > maxIncome) {
//     maxIncome = income;
//     topProduct = products[i].title;
//   }
// }

// console.log(topProduct);

// 4 books = [{title: "Монгол түүх", pages: 120, year: 2000, rating: 4.5}, {title: "Газар зүй", pages: 150, year: 2010, rating: 4.8}]
// Pages * rating хамгийн их утгатай номыг ол.
const books = [
  { title: "Монгол түүх", pages: 120, year: 2000, rating: 4.5 },
  { title: "Газар зүй", pages: 150, year: 2010, rating: 4.8 },
];
let max = 0;
let best = "";
for (let i = 0; i < books.length; i++) {
  let element = books[i].pages * books[i].year * books[i].rating;
  if (element > max) {
    max = element;
    best = books[i].title;
  }
}
console.log(best);
// students = [{name: "Бат", math: 70, english: 80, science: 90}, {name: "Сара", math: 60, english: 85, science: 95}, {name: "Наран", math: 100, english: 90, science: 80}]
// Хамгийн их дүнтэй оюутны нэрийг ол.
const students = [
  { name: "Бат", math: 70, english: 80, science: 90 },
  { name: "Сара", math: 60, english: 85, science: 95 },
  { name: "Наран", math: 100, english: 90, science: 80 },
];
let undur = 0;
let topStudent = "";
for (let i = 0; i < students.length; i++) {
  let total = students[i].math + students[i].english + students[i].science;
  if (total > undur) {
    undur = total;
    topStudent = students[i].name;
  }
}
console.log(topStudent);
// employees = [{name: "Амгалан", salary: 1000, active: true, department: "IT"}, {name: "Номин", salary: 1500, active: false, department: "HR"}, {name: "Баяр", salary: 1200, active: true, department: "IT"}]
// Active = true ажилтнуудын дундаж цалинг ол.

// products = [{title: "Уут", price: 500, sold: 10, category: "Plastic"}, {title: "Сав", price: 800, sold: 5, category: "Metal"}, {title: "Савх", price: 600, sold: 12, category: "Plastic"}]
// Category бүрийн нийт орлогыг ол.

// students = [{name: "Бат", math: 85, english: 90, science: 95}, {name: "Сара", math: 92, english: 88, science: 100}]
// Нийт дүн 270-с их оюутны нэрийг ол.

// books = [{title: "Монгол түүх", price: 1200, sold: 10, discount: 0.1}, {title: "Газар зүй", price: 1500, sold: 5, discount: 0.05}]
// Total revenue хамгийн их номыг ол.

// employees = [{name: "Амгалан", salary: 1000, bonus: 200, department: "IT"}, {name: "Номин", salary: 1500, bonus: 300, department: "HR"}, {name: "Баяр", salary: 1200, bonus: 100, department: "IT"}]
// Department = “IT” ажилтнуудын дундаж цалинг ол.

// students = [{name: "Бат", math: 70, english: 80, science: 90}, {name: "Сара", math: 60, english: 85, science: 95}, {name: "Наран", math: 100, english: 90, science: 80}]
// Хамгийн бага дүнтэй оюутны нэрийг ол.
