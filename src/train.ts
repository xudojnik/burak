/*
TASK Q:

Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda
*/

// masalani yechimi
function hasProperty(obj: object, str: string): boolean {
  const keys = Object.keys(obj);
  return keys.includes(str);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));

//console.log("============================================================")

/*
TASK P:

Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]
*/

// masalani yechimi
// function objectToArray(obj: any) {
//   const result = [];
//   for (let key in obj) {
//     result.push([key, obj[key]]);
//   }
//   return result;
// }

// console.log(objectToArray({ a: 10, b: 20 }));

//console.log("============================================================")

/*
TASK O:

Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
Qolganlari nested bo'lib yoki type'lari number emas.
*/

// masalani yechimi
// function calculateSumOfNumbers(values: unknown[]): number {
//   let total = 0;
//   for (let ell of values) {
//     if (typeof ell === "number") {
//       total += ell;
//     }
//   }
//   return total;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35])); // return 45

//console.log("============================================================")

/*
TASK N:

Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;
*/

// masalani yechimi
// function palindromCheck(text: string): boolean {
//   const reversedText = text.split("").reverse().join("");
//   return text === reversedText;
// }

// console.log(palindromCheck("dad"));

//console.log("============================================================")

/*
TASK M: 

Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
*/

// masalani yechimi

// function getSquareNumbers(numbers: number[]) {
//   return numbers.map((number) => {
//     return {
//       number: number,
//       square: number * number,
//     };
//   });
// }

// console.log(getSquareNumbers([1, 2, 3]));

//console.log("============================================================")

/*
TASK L: 

Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";
*/

// masalani yechimi

// function reverseSentence(text: string): string {
//     let words = text.split(" ");
//     let reversedWords = words.map((word) => {
//         return word.split("").reverse().join("")
//     });
//      return reversedWords.join(" ");
// }

// console.log(reverseSentence("we like coding!")); //return "ew ekil !gnidoc";

//console.log("============================================================")

/*  Project Standards:
  -Logging standards
  -Naming standards
     funcion, method, variable =>   camelCase  
     class =>                       PascalCase                    
     folder, file =>                kebab-case
     css =>                         snake_case 
  - Error handling
                                    
*/

/*
Traditinal Api
Rest Api
GraphQL Api
...
*/

/*
  Traditional FD  => SSR => EJS
  Modern FD       => SPA => REACT
*/
