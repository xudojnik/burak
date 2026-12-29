/*
TASK N:

Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;
*/

// masalani yechimi
function palindromCheck(text: string): boolean {
  const reversedText = text.split("").reverse().join("");
  return text === reversedText;
}

console.log(palindromCheck("dad"));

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
     funcion, method, variable => CAMEL  
     class => PASCAL                     
     folder, file => KEBAB
     css => SNAKE  
  - Error handling
                                    
*/

/*
Traditinal Api
Rest Api
GraphQL Api
...
*/