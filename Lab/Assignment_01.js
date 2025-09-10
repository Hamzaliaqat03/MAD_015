//Task1 
//apply all build-in funstions on a string
const str = "welcome to COMSATS";
console.log("Original String:", str);
console.log("Length:", str.length);
console.log("char at 1:", str.charAt(1));
console.log("char code at 1:", str.charCodeAt(1));
console.log("at -1:", str.at(-1));
console.log("to Upper:", str.toUpperCase());
console.log("to Lower:", str.toLowerCase());
console.log("trim:", str.trim());
console.log("trim Start:", str.trimStart());
console.log("trim End:", str.trimEnd());
console.log("index of 'o':", str.indexOf("o"));
console.log("last index of 'o':", str.lastIndexOf("o"));
console.log("includes 'COMSATS':", str.includes("COMSATS"));
console.log("starts with 'welcome':", str.startsWith("welcome"));
console.log("ends with 'COMSATS':", str.endsWith("COMSATS"));
console.log("slice(2,7):", str.slice(2,7));
console.log("substring(2,7):", str.substring(2,7));
console.log("substr(2,5):", str.substr(2,5));
console.log("replace 'COMSATS' with 'FAST':", str.replace("COMSATS", "FAST"));
console.log("replaceAll 'o' with 'X':", str.replaceAll("o", "X"));
console.log("repeat 3 times:", str.repeat(3));
console.log("padStart(20, '*'):", str.trim().padStart(20, "*"));
console.log("padEnd(20, '-'):", str.trim().padEnd(20, "-"));
console.log("match 'o':", str.match(/o/g));
console.log("search 'COMSATS':", str.search("COMSATS"));
console.log("compare 'a' vs 'b':", "a".localeCompare("b"));
console.log("valueOf:", str.valueOf());
console.log("toString:", str.toString());
console.log("raw:", String.raw`Line1\nLine2`);


// task 2
// apply all build-in funstions on an array
const arr = [1, 2, 3, 4, 5];
console.log("original Array:", arr);
console.log("length:", arr.length);
console.log("isArray:", Array.isArray(arr));
console.log("toString:", arr.toString());
console.log("join('-'):", arr.join("-"));
console.log("pop():", arr.pop(), "New Array:", arr);
console.log("push(6):", arr.push(6), "New Array:", arr);
console.log("shift():", arr.shift(), "New Array:", arr);
console.log("unshift(0):", arr.unshift(0), "New Array:", arr);
console.log("indexOf(3):", arr.indexOf(3));
console.log("lastIndexOf(3):", arr.lastIndexOf(3));
console.log("includes(4):", arr.includes(4));
console.log("slice(1,4):", arr.slice(1,4));
console.log("splice(2,1,10):", arr.splice(2,1,10), "New Array:", arr);
console.log("concat([7,8]):", arr.concat([7,8]));
console.log("reverse():", arr.reverse());
console.log("sort():", arr.sort((a,b) => a - b));