// 31. فنكشن تدمج مصفوفتين في مصفوفة واحدة
function mergeArrays(arr1, arr2) {
    return [...arr1, ...arr2];
}

// 32. فنكشن تعيد أكبر رقم في مصفوفة
function findMax(arr) {
    return Math.max(...arr);
}

// 33. فنكشن تعيد أصغر رقم في مصفوفة
function findMin(arr) {
    return Math.min(...arr);
}

// 34. فنكشن تحسب عدد مرات تكرار حرف معين في نص
function countChar(str, char) {
    return str.split("").filter(c => c === char).length;
}

// 35. فنكشن تحول النص إلى مصفوفة كلمات
function splitToWords(str) {
    return str.split(" ");
}

// 36. فنكشن تتحقق إذا كانت المصفوفة تحتوي على رقم سالب
function hasNegative(arr) {
    return arr.some(num => num < 0);
}

// 37. فنكشن تعيد مصفوفة تحتوي على أطوال الكلمات في مصفوفة نصوص
function wordsLengths(arr) {
    return arr.map(word => word.length);
}

// 38. فنكشن تحول مصفوفة من الأرقام إلى نصوص
function numsToStrings(arr) {
    return arr.map(num => num.tostring());
}

// 39. فنكشن تعيد النص مكرر n من المرات
function repeatStr(str, n) {
    return str.repeat(n);
}

// 40. فنكشن تحذف العنصر الأخير من المصفوفة وتعيد المصفوفة الجديدة
function removeLast(arr) {
    return arr.slice(0, -1);
}



// --- المنطق والعمليات المتوسطة (41-60) ---

// 41. فنكشن تحسب مضروب الرقم (Factorial)
function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}

// 42. فنكشن تولد رقماً عشوائياً بين 1 و 10
function randomTen() {
    return Math.floor(Math.random() * 10) + 1;
}


// 43. فنكشن تتحقق إذا كان النص ينتهي بحرف معين
function endsWith(str, char) {
    return str.endsWith(char);
}

// 44. فنكشن تحسب عدد حروف العلة (a, e, i, o, u) في نص
function countVowels(str) {
    return str.split("").filter(ch => "aeiouAEIOU".includes(ch)).length;
}

// 45. فنكشن تحذف العناصر المكررة من المصفوفة
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// 46. فنكشن ترتب المصفوفة تصاعدياً
function sortAsc(arr) {
    return [...arr].sort((a, b) => a - b);
}

// 47. فنكشن ترتب المصفوفة تنازلياً
function sortDesc(arr) {
    return [...arr].sort((a, b) => b - a);
}

// 48. فنكشن تتحقق إذا كانت الكلمة "Palindrome" (تقرأ من الجهتين نفس الشيء)
function isPalindrome(str) {
    let clean = str.toLowerCase();
    return clean === clean.split("").reverse().join("");
}

// 49. فنكشن تحول أول حرف من كل كلمة إلى حرف كبير// 49. تحويل أول حرف من كل كلمة إلى حرف كبير
function capitalizeWords(str) {
    return str
        .split(" ") 
        .map(word => word[0]?.toUpperCase() + word.slice(1)) 
        .join(" "); 
}

// 50. الأرقام المشتركة بين مصفوفتين
function getIntersection(arr1, arr2) {
    return arr1.filter(num => arr2.includes(num));
}

// 51. تحويل الرقم إلى ثنائي
function decimalToBinary(n) {
    return n.toString(2);
}

// 52. حساب عدد الكلمات في جملة
function wordCount(str) {
    return str.trim().split(/\s+/).length;
}

// 53. استبدال كلمة بكلمة أخرى
function replaceWord(str, oldW, newW) {
    return str.split(oldW).join(newW);
}

// 54. التحقق إذا كان الرقم أولياً
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// 55. إعادة أسماء المستخدمين من مصفوفة كائنات
function getNames(users) {
    return users.map(u => u.name);
}

// 56. حساب العمر من سنة الميلاد
function calcAge(birthYear) {
    return new Date().getFullYear() - birthYear;
}

// 57. توليد لون سداسي عشري عشوائي
function randomHexColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

// 58. التحقق إذا كانت المصفوفة مرتبة تصاعدياً
function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) return false;
    }
    return true;
}

// 59. دمج كائنين
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}

// 60. مجموع أرقام عدد معين
function sumDigits(n) {
    return n
        .toString()
        .split("")
        .reduce((sum, digit) => sum + Number(digit), 0);
}
