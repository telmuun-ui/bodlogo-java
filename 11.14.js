// 1. Доторх үгсийг урвуу болгох
// Эхний болон сүүлийн үгийг өөрчлөхгүй.
// Жишээ:
// Оролт:"JavaScript бол үнэхээр сонирхолтой хэл"
// Гаралт: "JavaScript лоб рээхнеүн йотлохронис хэл"
// const revWord = (text) => {
//   let word = text.split(" ");
//   if (word.length <= 2) return text;
//   for (let i = 1; i < word.length - 1; i++) {
//     word[i] = word[i].split("").reverse().join("");
//   }wh
//   return word.join(" ");
// };

// const input = "JavaScript бол үнэхээр сонирхолтой хэл";
// console.log(revWord(input));
// 2. Өгүүлбэр дэх давтагдахгүй үсгүүдийг тоолох (том жижиг ялгахгүй)
// Зөвхөн a–z үсгийг тоолно.
// Оролт: "Sain uu?"
// Гаралт: 4
// const countLetters = (text) => {
//   let counter = 0;
//   const letters = {};
//   for (let char of text) {
//     const seenletter = letters[char];
//     if (char >= "a" && char <= "z") {
//       if (!seenletter) {
//         letters[char] = 1;
//         counter++;
//       } else {
//         delete letters[char];
//         counter--;
//       }
//     }
//   }
//   console.log(letters);
//   return counter;
// };
// console.log(countLetters("sain uu"));
// 3. Давхардсан үсгүүдийг арилгаж дарааллыг хадгалах
// Оролт: "aabbccddeeff"
// Гаралт: "abcdef"
// const soLetters = (text) => {
//   let repeated = "";
//   for (let char of text) {
//     const seenletter = repeated[char];
//     if (!repeated.includes(char)) {
//       repeated = repeated + char;
//     }
//   }
//   return repeated;
// };
// console.log(soLetters("aabbccddeeff"));
// 4. kebab-case → camelCase болгох
// Оролт: "hello-world-example"
// Гаралт: "helloWorldExample"
const str = (text) => {
  let result = text.split("-");
  let all = result[0];
  for (let i = 1; i < result.length; i++) {
    let word = result[i];
    let camelword = word[0].toUpperCase() + word.slice(1);
    all = all + camelword;
  }
  return all;
};

console.log(str("hello-world-example".replace("_", "-")));
// 5. Урт нь 4-өөс их бол дундах үсгүүдийг “*” болгох
// Эхний 2 ба сүүлийн 2 үлдэнэ.
// Оролт: "mongolia"
// Гаралт: "mo****ia"
const mon = (text) => {
  if (text.length <= 4) return text;

  const first = text.slice(0, 2);
  const last = text.slice(-2);

  const star = text.length - 4;
  const stars = "*".repeat(star);
  return first + stars + last;
};

// console.log(mon("mongolia"));

// 1. Объектын бүх key-үүдийг camelCase руу хөрвүүлэх

// Дотроо объект байвал тэрийг ч хөрвүүлнэ.

// 2. Объект доторх утгуудын төрлийг тоолох

// Тоо, стринг, boolean, массив, объект – тус бүр хэд байгааг тооцно.

// 3. Объектыг Deep Freeze хийх

// Object.freeze()-ийг ашигла.

// 4. Тодорхой утгатай бүх key-ийг олох

// Давхар объектууд дундаас ч хайна.

// Жишээ: утга нь "admin" бол "role": "admin" гэх бүх key-г буцаах.

// 5. Объектын key ба value-г сольж шинэ объект үүсгэх

// Жишээ: { a: 1, b: 2 } → { 1: "a", 2: "b" }
