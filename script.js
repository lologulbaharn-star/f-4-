// 31. فنكشن تدمج مصفوفتين في مصفوفة واحدة
function mergeArrays(arr1, arr2) {
    return [...arr1, ...arr2];
}
console.log('mergeArrays([1,2],[3,4]) =', mergeArrays([1,2],[3,4]));

// 32. فنكشن تعيد أكبر رقم في مصفوفة
function findMax(arr) {
    return Math.max(...arr);
}
console.log('findMax([1,5,3]) =', findMax([1,5,3]));

// 33. فنكشن تعيد أصغر رقم في مصفوفة
function findMin(arr) {
    return Math.min(...arr);
}
console.log('findMin([1,5,3]) =', findMin([1,5,3]));

// 34. فنكشن تحسب عدد مرات تكرار حرف معين في نص
function countChar(str, char) {
    return str.split("").filter(c => c === char).length;
}
console.log('countChar("hello","l") =', countChar("hello","l"));

// 35. فنكشن تحول النص إلى مصفوفة كلمات
function splitToWords(str) {
    return str.split(" ");
}
console.log('splitToWords("hello world") =', splitToWords("hello world"));

// 36. فنكشن تتحقق إذا كانت المصفوفة تحتوي على رقم سالب
function hasNegative(arr) {
    return arr.some(num => num < 0);
}
console.log('hasNegative([1,-2,3]) =', hasNegative([1,-2,3]));

// 37. فنكشن تعيد مصفوفة تحتوي على أطوال الكلمات في مصفوفة نصوص
function wordsLengths(arr) {
    return arr.map(word => word.length);
}
console.log('wordsLengths(["hi","world"]) =', wordsLengths(["hi","world"]));

// 38. فنكشن تحول مصفوفة من الأرقام إلى نصوص
function numsToStrings(arr) {
    return arr.map(num => num.toString());
}
console.log('numsToStrings([1,2,3]) =', numsToStrings([1,2,3]));

// 39. فنكشن تعيد النص مكرر n من المرات
function repeatStr(str, n) {
    return str.repeat(n);
}
console.log('repeatStr("hi",3) =', repeatStr("hi",3));

// 40. فنكشن تحذف العنصر الأخير من المصفوفة وتعيد المصفوفة الجديدة
function removeLast(arr) {
    return arr.slice(0, -1);
}
console.log('removeLast([1,2,3]) =', removeLast([1,2,3]));



// --- المنطق والعمليات المتوسطة (41-60) ---

// 41. فنكشن تحسب مضروب الرقم (Factorial)
function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}
console.log('factorial(5) =', factorial(5));

// 42. فنكشن تولد رقماً عشوائياً بين 1 و 10
function randomTen() {
    return Math.floor(Math.random() * 10) + 1;
}
console.log('randomTen() =', randomTen());


// 43. فنكشن تتحقق إذا كان النص ينتهي بحرف معين
function endsWith(str, char) {
    return str.endsWith(char);
}
console.log('endsWith("hello","o") =', endsWith("hello","o"));

// 44. فنكشن تحسب عدد حروف العلة (a, e, i, o, u) في نص
function countVowels(str) {
    return str.split("").filter(ch => "aeiouAEIOU".includes(ch)).length;
}
console.log('countVowels("hello") =', countVowels("hello"));

// 45. فنكشن تحذف العناصر المكررة من المصفوفة
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
console.log('removeDuplicates([1,2,2,3]) =', removeDuplicates([1,2,2,3]));

// 46. فنكشن ترتب المصفوفة تصاعدياً
function sortAsc(arr) {
    return [...arr].sort((a, b) => a - b);
}
console.log('sortAsc([3,1,2]) =', sortAsc([3,1,2]));

// 47. فنكشن ترتب المصفوفة تنازلياً
function sortDesc(arr) {
    return [...arr].sort((a, b) => b - a);
}
console.log('sortDesc([3,1,2]) =', sortDesc([3,1,2]));

// 48. فنكشن تتحقق إذا كانت الكلمة "Palindrome" (تقرأ من الجهتين نفس الشيء)
function isPalindrome(str) {
    let clean = str.toLowerCase();
    return clean === clean.split("").reverse().join("");
}
console.log('isPalindrome("madam") =', isPalindrome("madam"));

// 49. فنكشن تحول أول حرف من كل كلمة إلى حرف كبير// 49. تحويل أول حرف من كل كلمة إلى حرف كبير
function capitalizeWords(str) {
    return str
        .split(" ") 
        .map(word => word[0]?.toUpperCase() + word.slice(1)) 
        .join(" "); 
}
console.log('capitalizeWords("hello world") =', capitalizeWords("hello world"));

// 50. الأرقام المشتركة بين مصفوفتين
function getIntersection(arr1, arr2) {
    return arr1.filter(num => arr2.includes(num));
}
console.log('getIntersection([1,2,3],[2,3,4]) =', getIntersection([1,2,3],[2,3,4]));

// 51. تحويل الرقم إلى ثنائي
function decimalToBinary(n) {
    return n.toString(2);
}
console.log('decimalToBinary(5) =', decimalToBinary(5));

// 52. حساب عدد الكلمات في جملة
function wordCount(str) {
    return str.trim().split(/\s+/).length;
}
console.log('wordCount("Hello world!") =', wordCount("Hello world!"));

// 53. استبدال كلمة بكلمة أخرى
function replaceWord(str, oldW, newW) {
    return str.split(oldW).join(newW);
}
console.log('replaceWord("I like butterflies","butterflies","dolphins") =', replaceWord("I like butterflies","butterflies","dolphins"));

// 54. التحقق إذا كان الرقم أولياً
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log('isPrime(7) =', isPrime(7));

// 55. إعادة أسماء المستخدمين من مصفوفة كائنات
function getNames(users) {
    return users.map(u => u.name);
}
console.log('getNames([{name:"Ali"},{name:"Lena"}]) =', getNames([{name:"Ali"},{name:"Lena"}]));

// 56. حساب العمر من سنة الميلاد
function calcAge(birthYear) {
    return new Date().getFullYear() - birthYear;
}
console.log('calcAge(2000) =', calcAge(2000));

// 57. توليد لون سداسي عشري عشوائي
function randomHexColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}
console.log('randomHexColor() =', randomHexColor());

// 58. التحقق إذا كانت المصفوفة مرتبة تصاعدياً
function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) return false;
    }
    return true;
}
console.log('isSorted([1,2,3]) =', isSorted([1,2,3]));

// 59. دمج كائنين
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
console.log('mergeObjects({a:1},{b:2}) =', mergeObjects({a:1},{b:2}));

// 60. مجموع أرقام عدد معين
function sumDigits(n) {
    return n
        .toString()
        .split("")
        .reduce((sum, digit) => sum + Number(digit), 0);
}
console.log('sumDigits(123) =', sumDigits(123));

