// 1
// const utga = (a, b, c) => {
//   return a + b + c;
// };
// const perimeter = utga(3, 5, 9);
// console.log("Gurvaljinii perimeter", perimeter);
// // 2
// const utga = (a, b, c, d, e) => {
//   return a + b + c + d + e;
// };
// const niilber = utga(1, 3, 5, 7, 8.7);
// console.log(niilber);
// 3
// const getArea = (a, b) => {
//   return a * b;
// };

// const getPeremeter = (a, b) => {
//   return (a + b) * 2;
// };

// const areaAndPere = (a, b) => {
//   const area = getArea(a, b);
//   const perimeter = getPeremeter(a, b);

//   return { area, perimeter };
// };

// console.log(areaAndPere(5, 6));
// 4
// const total = (sec) => {
//   const min = Math.floor(sec / 60);
//   const second = sec % 60;
//   return min + "minute" + second + "second";
// };
// console.log(total(98));
// 5
// const total = (sec) => {
//   const tsag = Math.floor(sec / 60);
//   const min = sec % 60;
//   return tsag + "tsag" + min + "min";
// };
// console.log(total(1297));
// 6
// const total = (min, sec) => {
//   const seconds = min * 60;
//   return seconds + sec + "seconds";
// };
// const result = total(875, 88);
// console.log(result);
// 7
// const total = (tsag, min, sec) => {
//   const hour = tsag * 60;
//   const minute = hour + min;
//   const second = minute * 60;
//   return second + sec + "seconds";
// };
// const result = total(83, 84, 85);
// console.log(result);
// 1
// const utga = (honogs) => {
//   const honog = Math.floor(honogs / 24);
//   const tsag = honogs - honog * 24;
//   return { honog, tsag };
// };
// console.log(utga(38));
// // 2
// const days = (a, b) => {
//   const day = a * 24;
//   const hours = day + b;
//   return { hours };
// };
// const result = days(4, 40);
// console.log(result);
// 3
// const utga = (a) => {
//   const year = Math.floor(a / 12);
//   const month = a - year * 12;
//   return { year, month };
// };
// console.log(utga(106));
// 4
// const days = (a, b) => {
//   const jil = a * 12;
//   const sar = jil + b;
//   return { sar };
// };
// const result = days(90, 98);
// console.log(result);
// 5
// const baga = (num1, num2, num3, num4) => {
//   let min = num1;
//   if (num2 < min) min = num2;
//   if (num3 < min) min = num3;
//   if (num4 < min) min = num4;
//   return min;
// };
// console.log(baga(9, 3, 2, 8));
// 6
// const utga = (a, b, c, d) => {
//   let product = 1;
//   const numbers = [a, b, c, d];

//   for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] < 5) {
//       product = product * numbers[i];
//     }
//   }

//   return product;
// };

// console.log(utga(2, 9, 4, 3));
// 7
// const utga = (a, b, c, d) => {
//   let product = 1;
//   const numbers = [a, b, c, d];

//   for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] > 5) {
//       product = product * numbers[i];
//     }
//   }

//   return product;
// };

// console.log(utga(11, 9, 4, 3));
//1 2 тоог оруулж ихийг нь хэвлэх
// const utga = (num1, num2) => {
//   let ih = 1;
//   if (ih < num1) {
//     ih = num1;
//   }
//   if (ih < num2) {
//     ih = num2;
//   }
//   return ih;
// };
// console.log(utga(5, 3));
//2 Тоог тэгш/сондгой шалга\
// const utga = (a) => {
//   if (a % 2 === 0) {
//     console.log("even");
//   } else {
//     console.log("odd");
//   }
// };
// console.log(utga(35));
//3 3 ширхэг тоон дундах хамгийн их/хамгийн бага
// const utga = (a, b, c) => {
//   let ih = a;
//   let baga = a;
//   if (ih < b) {
//     ih = b;
//   }
//   if (ih < c) {
//     ih = c;
//   }
//   if (baga > b) {
//     baga = b;
//   }
//   if (baga > c) {
//     baga = c;
//   }

//   return { ih, baga };
// };
// console.log(utga(11, 5, 3));
//4 Стрингийн уртыг хэвлэх
const nerUrt = (ner) => {
  return { ner };
};
console.log(nerUrt("Telmuun".length));
//5 Стринг эхний болон сүүлчийн тэмдгийг нийлүүлэх

//6 Стрингийг том үсэг болгож хувиргах
//7 Стринг дотор тодорхой тэмдэгт байгаа эсэхийг шалгах. Жишээ: "banana", "n" → true
//8 Тоог 3-аар болон 5-аар хуваагддаг эсэхийг шалгах. 3-т хуваагдал Fizz, 5-т хуваагдал Buzz, хоюуланд нь хуваагддаг бол FizzBuzz гэх хэвлэ
//9 Хоёр string-ийг нэгтгэх a = Hello b = World
//10 2 тооны дундаж
// Тоо эерэг эсвэл сөрөг эсэхийг шалгах - "эерэг", "сөрөг" эсвэл "тэг"
// Тоог 10-аас их эсэхийг шалгах
// Хоёр тоо тэнцүү эсэхийг шалгах - "тэнцүү" эсвэл "ялгаатай"
// Тоог 100-аас их, 0-аас бага эсэхийг шалгах
// Тоог 10%, 20% эсвэл 30% өсгөх
// Тоог 100-аас хэтэрвэл 100 болгож хэвлэх
// Хоёр тэмдэгт ижил эсэхийг шалгах === ашиглах
// Хоёр оронтой тооны цифрүүдийг сольж урвуулах
// Тоо сөрөг бол эерэг болгож, эерэг бол хэвээр үлдээх
// 1970.01.01 -ээс яг одоог хүртэл хэдэн он, сар, өдөр, цаг, минут, секунд, дооль, милисекунд өнгөрсөнг ол
// Дугаарын хязгаарлалтаар машин чинь хэд хэд дэх өдөр явахгүйг хэвлэнэ
