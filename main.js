//1
const now = new Date();
const day = String(now.getDate()).padStart(2, '0');
const month = String(now.getMonth() + 1).padStart(2, '0');
const year = now.getFullYear();
const hours = String(now.getHours()).padStart(2, '0');
const minutes = String(now.getMinutes()).padStart(2, '0');

console.log(`${day}.${month}.${year} | ${hours}:${minutes}`); 


//////2
function validateEmail(email) {
    const hasAt = email.includes('@');
    const notAtStart = email.indexOf('@') > 0;
    const notEndsWithDot = !email.endsWith('.');
    return hasAt && notAtStart && notEndsWithDot;
}

console.log(validateEmail("test@example.com"));
console.log(validateEmail("@example.com"));     




const text3 = "Central Intelligence Agency";
const abbreviation = text3
    .split(' ')
    .map(word => word[0].toUpperCase())
    .join('');

console.log(abbreviation); 



// Задача 4
const forbiddenWords = ['bad', 'wrong'];
const text4 = "This is a Bad situation.";
const lowerText = text4.toLowerCase();
const hasCensorship = forbiddenWords.some(word => lowerText.includes(word.toLowerCase()));

console.log(hasCensorship); 



// Задача 5

const input5 = "яблоко , бананa,апельсин , киви";
const cleanArray = input5.split(',').map(item => item.trim());

console.log(cleanArray); 



//Задача 6
 
const fileName = "photo.png";
const lastDotIndex = fileName.lastIndexOf('.');
const newFileName = fileName.slice(0, lastDotIndex) + ".webp";

console.log(newFileName); 


// Задача 7
const text7 = "Beautiful day";
const vowels = ['a', 'e', 'i', 'o', 'u'];
let count = 0;

for (let char of text7.toLowerCase()) {
    if (vowels.includes(char)) {
        count++;
    }
}

console.log(count); 