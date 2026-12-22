/*
TASK L: 

Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";
*/


// masalani yechimi

function reverseSentence(text: string): string {
    let words = text.split(" ");
    let reversedWords = words.map((word) => {
        return word.split("").reverse().join("")
    });
     return reversedWords.join(" ");
}

console.log(reverseSentence("we like coding!")); //return "ew ekil !gnidoc";