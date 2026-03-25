//  Print 10 to 1 using generator function
{
    function* printing() {
        for (i = 10; i >= 1; i--) {
            yield i
        }
    }

    const numbers = printing()
    for (let num of numbers) {
        console.log(num)
    }

}


//  Generate infinite odd numbers with 1s interval

{
    let num = 2;
    setInterval(() => {
        console.log(num)
        num += 2
    }, 1000)
}

// Timer function to print 1-10 with intervals
{
    let count = 1;
    let interval = setInterval(() => {
        console.log(count)
        count++
        if (count > 10) {
            clearInterval(interval)
        }


    }, 1000)


}

//Function to generate 6-digit random OTP
{

    function otpgenarator() {
        return Math.floor(10000 + (Math.random() * 900000))
    }
    console.log(otpgenarator())
    console.log(otpgenarator())
}


// Print current time without date
{
    const now = new Date()
    console.log(now.toLocaleTimeString())


    //second method
    const hour = now.getHours()
    const minutes = now.getMinutes()
    const seconds = now.getSeconds()
    const time = `${hour}:${minutes}:${seconds}`
    console.log(time)


}

// date 15 days ago
{
    const today = new Date()
    const pastdate = new Date();
    pastdate.setDate(today.getDate() - 15)
    console.log(today)
    console.log(pastdate)
    console.log(pastdate.getDate())


    //anothr way

    {
        const today = new Date()
        const pastdate = new Date();
        pastdate.setDate(today.getDate() - 15)
        console.log(today)
        console.log(pastdate)
        console.log(`${pastdate.getYear()}:${pastdate.getMonth()}:${pastdate.getDate()}`)
    }

}

//Tomorrow's date in DD-MM-YYYY format
{
    const today = new Date()
    today.setDate(today.getDate() + 1)
    const year = today.getFullYear()
    const month = today.getMonth() + 1
    const date = today.getDate()
    const towmmorow = `${date}:${month}:${year}`
    console.log(towmmorow)


}

//Find non-repeating elements from array

{
    function findingnonrepeat(array) {
        let freq = {};
        for (let value of array) {
            freq[value] = (freq[value] || 0) + 1
        }
        return array.filter((num) => freq[num] === 1)
    }

    const nums = [1, 2, 2, 3, 4, 4, 5];
    console.log(findingnonrepeat(nums))

}

//Remove duplicate even numbers from array

{

    let array = [2, 4, 2, 3, 5, 4, 6, 6, 7];
    function removingRepeat(array) {
        let seen = new Set();
        return array.filter((value) => {
            if (value % 2 == 0) {
                if (seen.has(value)) return false;
                seen.add(value)
            }
            return true
        })

    }

    console.log(removingRepeat(array))

}

//Remove duplicates from string
{
    let word = "programming"
    function removingduplicates(string) {
        let result = ''
        let object = {}
        for (let char of string) {
            if (!object[char]) {
                object[char] = true
                result += char
            }
        }
        return result
    }

    console.log(removingduplicates(word))

}

// second largest from sentence
{

    function longest(sentence) {
        let words = sentence.split(' ')
        let large = ''
        let second = ''
        for (let word of words) {
            if (word.length > large.length) {
                second = large;
                large = word
            }
            else if (word.length > second.length && word.length !== large.length) {
                second = word
            }
        }
        return second
    }

    console.log(longest("I am learning JavaScript programming"));

}

//palindromicSubString
{
    function palindromicSubString(word) {
        let result = []
        function isPalindrome(s) {
            return s == s.split('').reverse().join('')
        }
        for (i = 0; i < word.length; i++) {
            for (j = i + 1; j <= word.length; j++) {
                let sub = word.slice(i, j)
                if (isPalindrome(sub)) result.push(sub)
            }
        }
        return result
    }

    console.log(palindromicSubString("abba"));


}

//Find longest common prefix

{


    function commonprefix(array) {
        array.sort()
        let first = array[0]
        let last = array[array.length - 1]
        let i = 0;
        while (i < first.length && first[i] == last[i]) {
            i++
        }
        return first.slice(0, i)
    }

    let array = ["flower", "flow", "flight"]
    console.log(commonprefix(array))

}

// flattening array

{


    const arr = [1, [2, [3, [4, 5]]]];
    function flattningarray(array) {
        let result = []
        for (let value of array) {
            if (Array.isArray(value)) {
                result = result.concat(flattningarray(value))
            }
            else {
                result.push(value)
            }
        }
        return result
    }
    console.log(flattningarray(arr))

}

//Remove character from string
{

    function removingcharactor(string, ch) {
        let result = '';
        for (let char of string) {
            if (char != ch) {
                result += char
            }
        }
        return result
    }
    console.log(removingcharactor('malayalam', 'a'))

}

//

{
    function removingnumber(array, target) {
        {
            let result = []
            for (let value of array) {
                if (value != target) {
                    result.push(value)
                }
            }
            return result
        }


    }
    let array = [1, 2, 3, 4, 5, 6, 7, 8, 1, 6, 7]
    console.log(removingnumber(array, 1))
}

//Check if arguments are fractional numbers
{
    function checkfragments(num) {
        return Number.isFinite(num) && !Number.isInteger(num)

    }
    console.log(checkfragments(10.19))

}
//Throw error if all arguments are null

{
    function validArguments(...args) {
        if (args.every((value) => value === null)) {
            throw new Error('arguments are null')
        }
        return 'valid arguments'
    }
    console.log(validArguments(null, 1))
}
//Random number between 0-100 not multiple of 5
{

    function genarateNumber() {
        let num;
        do {
            num = Math.floor(Math.random() * 101)


        } while (num % 5 == 0)
        return num
    }
    console.log(genarateNumber())
}

// validate morethan two space in sentence


{


    function validateSentence(sentence) {
        let count = 0;
        for (let value of sentence) {
            if (value == ' ') {
                count++
                if (count > 2) return false
            }
            else {
                count = 0
            }
        }
        return true
    }

    console.log(validateSentence('hi hlo naseef'))


}
//Find duplicate combinations that sum to 4
{

    function findvalues(array) {
        let seen = new Set();
        let result = new Set();
        for (let num of array) {
            let target = 4 - num;
            if (seen.has(target)) {
                let pair = [num, target].sort((a, b) => a - b)
                result.add(pair.toString())

            }
            seen.add(num)
        }
        return Array.from(result).map((value) => value.split(',').map(Number))
    }

    console.log(findvalues([1, 2, 3, 2, 1, 0, 4]))

}
//Swap elements in array
{
    function swap(array, i, j) {
        let temp = array[i]
        array[i] = array[j]
        array[j] = temp
        return array
    }

    let arr = [10, 20, 30, 40];
    console.log(swap(arr, 1, 3));
}
//Reverse string in its place
{

    function reversestring(string) {
        let array = string.split('')
        let left = 0, right = array.length - 1;
        while (left < right) {
            [array[left], array[right]] = [array[right], array[left]]
            left++
            right--
        }
        return array.join('')
    }
    console.log(reversestring('naseef'))
}
//IsAnagram function

{
    function isAnagram(string1, string2) {
        let freq = {}
        if (string1.length != string2.length) return false;
        for (let char of string1) {
            freq[char] = (freq[char] || 0) + 1
        }
        for (let char of string2) {
            if (!freq[char]) return false
            freq[char]--
        }
        return true
    }

    console.log(isAnagram("listen", "silent")); // true
    console.log(isAnagram("hello", "world"));
}



{

    // valid parenthesis

    function validParenthesis(string) {
        let stack = [];
        let map = {
            ')': '(',
            '}': '{',
            ']': '['
        }
        for (let char of string) {
            if (char == '(' || char == '{' || char == '[') {
                stack.push(char)
            }
            else {
                if (stack.pop() !== map[char]) return false
            }
        }
        return stack.length == 0
    }
    console.log(validParenthesis("()"));
    console.log(validParenthesis("()[]{}"));
    console.log(validParenthesis("(]"));

}

//Name.reverse() polyfill
{

    String.prototype.reverse = function () {
        let result = ''
        for (i = this.length - 1; i >= 0; i--) {
            result += this[i]
        }
        return result
    }
    let name = "Naseef";
    console.log(name.reverse())

}
// delaying three seconds and then print
{

    function delay(seconds) {
        return new Promise((resolve) => {
            setInterval(() => {
                resolve(seconds)
            }, seconds * 1000)
        })
    }
    console.log('hii')
    delay(3).then(() => console.log('naseef'))

}
// finding missing number from unsorted array
{
    function findMissing(array, n) {
        let seen = new Set(...[array]);
        let missing = []
        for (let i = 1; i <= n; i++) {
            if (!seen.has(i)) {
                missing.push(i)
            }
        }
        return missing
    }
    console.log(findMissing([1, 3, 5, 2, 8], 8));
}
// removing duplicate odd
{
    function removeduplicateodd(array) {
        let seen = new Set();
        return array.filter((value) => {
            if (value % 2 !== 0) {
                if (seen.has(value)) return false;
                seen.add(value)
            }
            return true
        })
    }
    let array = [2, 4, 2, 3, 5, 4, 6, 6, 7, 3];
    console.log(removeduplicateodd(array))

}

//Sort nearly sorted array
{
    function nearlysorted(array) {
        for (let i = 1; i < array.length; i++) {
            let key = array[i];
            let j = i - 1;
            while (j >= 0 && array[j] > key) {
                array[j + 1] = array[j]
                j--
            }
            array[j + 1] = key

        }
        return array
    }
    let array = [6, 5, 3, 2, 8, 10, 9]
    console.log(nearlysorted(array))

}
//shuffling the array
// 🧠 How it Works

// Start from the end of the array.

// Pick a random index j from 0 to i.

// Swap arr[i] and arr[j].

// Repeat until i = 0

{
    function shuffleArray(array) {
        for (i = array.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]
        }
        return array
    }
    let arr = [1, 2, 3, 4, 5, 6];
    console.log(shuffleArray(arr))
}


//conditionaly mergin object

{
    function mergeObjects(obj1, obj2) {
        let result = { ...obj1 };
        for (let key in obj2) {
            if (obj2[key] !== null && obj2[key] !== undefined) {
                result[key] = obj2[key]
            }
        }
        return result
    }
    const obj1 = { a: 1, b: 2, c: 3 };
    const obj2 = { b: null, c: 30, d: 4 };

    console.log(mergeObjects(obj1, obj2));
}
//copying method from one object to another
{

    const source = {
        name: 'naseef',
        sum(a, b) {
            return a + b
        },
        greet() {
            console.log(`welcome ${this.name}`)
        }
    }

    const target = {
        value: 25,
        name: 'sarah'
    }
    for (let key in source) {
        if (typeof (source[key]) === 'function') {
            target[key] = source[key]
        }
    }
    target.greet()
    console.log(target.sum(10, 2))

}

//flattening nested object

{

    function flatteningobject(obj, parentkey = '', result = {}) {
        for (let key in obj) {
            let newKey = parentkey ? `${parentkey}.${key}` : key;
            if (typeof obj[key] == 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
                flatteningobject(obj[key], newKey, result)
            }
            else {
                result[newKey] = obj[key]
            }
        }
        return result
    }
    const obj = {
        name: "John",
        address: {
            city: "Delhi",
            pin: 110001,
            location: {
                lat: 28.6,
                lng: 77.2
            }
        }
    };
    console.log(flatteningobject(obj));

}
//proxy object

{
    let user = {
        name: 'naseef',
        age: 24
    }

    const proxyUser = new Proxy(user, {
        get(target, property) {
            return target[property]
        },
        set(target, prop, value) {
            target[prop] = value
            return true
        }
    })
    console.log(proxyUser.name)
    proxyUser.age = 25
    console.log(proxyUser.age)

}

//proxy object better one

{


    const user = {
        name: 'naseef',
        age: 25
    }

    const handler = {
        get: (target, prop) => {
            if (prop in target) {
                return target[prop]
            }
            else {
                return 'propery doesnt exist'
            }
        },
        set: (target, prop, value) => {
            if (prop === 'age' && value < 0) {
                console.log('age cannot negative value')
                return false
            }
            else {
                target[prop] = value
                return true
            }
        }
    }

    const proxyuser = new Proxy(user, handler)
    console.log(proxyuser.name)
    console.log(proxyuser.age)
    console.log(proxyuser.place)
    proxyuser.age = 5
    console.log(proxyuser)
}

//removing elements without inbuilt

{
    function removingElements(array, value) {
        let result = [], index = 0;
        for (let element of array) {
            if (element != value) {
                result[index] = element;
                index++
            }
        }
        return result
    }
    let array = [1, 2, 3, 4, 5, 6, 7, 2]
    console.log(removingElements(array, 2))

}

//check whether the given object is empty or not without using inbuilt methods,

{
    function objectisEmpty(object) {
        for (let key in object) {
            return false
        }
        return true
    }

    let person = {
        name: 'naseef',
    }
    console.log(objectisEmpty(person))
}

//print Fibonacci series without recursion,

{

    function fibonacci(n) {
        let a = 0, b = 1;
        for (i = 0; i < n; i++) {
            console.log(a)
            let next = a + b
            a = b;
            b = next
        }


    }
    fibonacci(10)

}



//find average score of each class from an array of student objects
{
    const students = [
        { name: "A", class: "10A", score: 80 },
        { name: "B", class: "10A", score: 90 },
        { name: "C", class: "10B", score: 70 },
        { name: "D", class: "10B", score: 60 },
        { name: "E", class: "10C", score: 85 }
    ];

    function averageScoresByClass(students) {
        const classData = students.reduce((acc, student) => {
            let cls = student.class;
            if (!acc[cls]) {
                acc[cls] = { total: 0, count: 0 }
            }
            acc[cls].total += student.score;
            acc[cls].count += 1
            return acc
        }, {})
        let result = {}
        for (let value in classData) {
            result[value] = classData[value].total / classData[value].count
        }
        return result
    }
    console.log(averageScoresByClass(students))
}

//longest non-repeating substring

{

    function longestSubstring(s) {
        let max = 0, left = 0, right = 0;
        let seen = new Set()
        for (let right = 0; right < s.length; right++) {
            while (seen.has(s[right])) {
                seen.delete(s[left])
                left++
            }
            seen.add(s[right])
            max = Math.max(max, right - left + 1)
        }

        return max
    }

    input = "abcabcbb"
    console.log(longestSubstring(input))



}

{

    function longestSubstring(s) {
        let left = 0, right = 0, start = 0, maxLength = 0;
        let seen = new Set()
        for (right = 0; right < s.length; right++) {
            if (seen.has(s[right])) {
                seen.delete(s[left])
                left++
            }
            seen.add(s[right])
            if ((right - left + 1) > maxLength) {
                maxLength = right - left + 1
                start = left
            }

        }


        return s.substring(start, start + maxLength)

    }


    console.log(longestSubstring("abcabcbb")); // "abc"
    console.log(longestSubstring("pwwkew"));   // "wke"
    console.log(longestSubstring("dvdf"));


}
//Array.forEach: flip sign of numbers

{

    const arr = [1, -2, 3, -4, 5];

    arr.forEach((value, index, array) => {
        array[index] = -value
    })

    console.log(arr)

}

//object.freeze (practical)

{
    const user = {
        name: "Naseef",
        age: 22
    };

    Object.freeze(user);

    // Try modifying
    user.age = 25;
    user.city = "Calicut";
    delete user.name;

    console.log(user);




}
//Object.defineProperty(practical and theory)
{
    let person = {}

    Object.defineProperty(person, 'name', {
        value: 'naseef',
        writable: false

    })
    person.name = 'sarah'
    console.log(person.name)
}

//sum of values of nested objects (practical)
{

    const obj = {
        a: 10,
        b: {
            c: 20,
            d: {
                e: 30
            }
        },
        f: 5
    };

    function sumofobject(obj) {
        let sum = 0
        for (let key in obj) {
            if (typeof obj[key] == 'number') {
                sum += obj[key]
            }
            else if (typeof obj[key] == 'object' && obj[key] !== null) {
                sum += sumofobject(obj[key])
            }
        }
        return sum
    }

    console.log(sumofobject(obj))




}

//convert [1,2,0,[3,7]] into 2,4,0,6,14 using only array methods(practical)
{
    let array = [1, 2, [0, [3, 7]]]
    const a = array.flat(Infinity).map((value) => value * 2)
    console.log(a)

    //answer without flattening

    function doubling(array) {
        return array.map((item) => {
            return Array.isArray(item) ? doubling(item) : item * 2
        })
    }
    console.log(doubling(array))


}

//generator function to print infinite odd numbers with a 1-second interval,
{
    function* oddGenerator() {
        let n = 1;
        while (true) {
            yield n;
            n += 2;
        }
    }

    const gen = oddGenerator();


    setInterval(() => {
        console.log(gen.next().value);
    }, 1000);
}

//fibonacci sum without reccurssion
{

    function fibosum(n) {
        let a = 0, b = 1, sum = 0;
        for (i = 0; i < n; i++) {

            sum += a
            let next = a + b;
            a = b;
            b = next
        }
        return sum
    }

    console.log(fibosum(8))
}


{
    function fibo(n) {
        if (n == 0) return 0
        if (n == 1) return 1

        return fibo(n - 1) + fibo(n - 2)
    }

    function sumOfn(n) {
        let sum = 0;
        for (i = 0; i < n; i++) {
            sum += fibo(i)
        }
        return sum
    }

    console.log(sumOfn(8))
}

//reduce-2nd smallest even number

{
    const numbers = [10, 2, 5, 8, 1, 4, 7, 3];

    const result = numbers.reduce((acc, value) => {
        if (value % 2 == 0) {
            if (value < acc.smallest) {
                acc.secondsmallest = acc.smallest
                acc.smallest = value
            }
            else if (value < acc.secondsmallest && value != acc.smallest) {
                acc.secondsmallest = value
            }
        }
        return acc

    }, { smallest: Infinity, secondsmallest: Infinity })

    console.log("Second Smallest Even:", result.secondsmallest);


}

//function to delete the last property of an obj
{

    const user = { name: "Alice", age: 25, location: "NY" };
    function todeleteLast(object) {
        let array = Object.entries(object)
        array.pop()
        const result = Object.fromEntries(array)
        return result
    }

    console.log(todeleteLast(user))
}

{

    function removelast(object) {
        let keys = Object.keys(object)
        let last = keys[keys.length - 1]
        delete object[last]
        return object
    }

    console.log(removelast(user))
}

const user = {
    name: "Alice",
    details: {
        age: 25,
        address: { city: "New York" }
    }
};

//make an obj immutable - recursion
{
    function makingImmutable(object) {
        let properties = Object.getOwnPropertyNames(object)
        for (let value of properties) {
            let item = object[value];
            if (typeof item == 'object' && item !== null) {
                makingImmutable(item)
            }
        }
        return Object.freeze(object)
    }
    makingImmutable(user)
    user.name = 'sarah'
    user.details.age = 26
    user.details.address.city = 'mlp'
    console.log(user)
}
//  extracting string  

{

    const nestedData = {
        id: 1,
        info: {
            name: "Gemini",
            tags: ["AI", "LLM"],
            meta: {
                description: "A helpful assistant",
                version: 3
            }
        },
        status: "active"
    };

    function extractingStrings(object, result = []) {
        for (let key in object) {
            let value = object[key]
            if (typeof value == 'string') {
                result.push(value)
            }
            else if (typeof value == 'object' && value !== null) {
                extractingStrings(value, result)
            }
        }
        return result

    }

    console.log(extractingStrings(nestedData))



}

//countdown timer than ticks from 10 to 0 seconds and stops

{
    function counter(count) {
        let interval;
        interval = setInterval(() => {
            console.log(count)

            if (count == 0) {
                clearInterval(interval)
            }
            count--
        }, 1000)

    }

    counter(10)
}

// create a classs


{
    class Car {
        // 1. The Constructor: Runs when you create a new instance
        constructor(brand, model) {
            this.brand = brand;
            this.model = model;
        }

        // 2. A Method: A function available to all instances
        displayInfo() {
            return `This car is a ${this.brand} ${this.model}.`;
        }
    }

    // 3. Creating an Instance (Object)
    const myCar = new Car("Tesla", "Model 3");
    console.log(myCar.displayInfo()); // Output: This car is a Tesla Model 3.
}

//anagram

{
    function isAnagram(string1, string2) {
        if (string1.length !== string2.length) {
            return false
        }
        let lookup = {}
        for (let value of string1) {
            lookup[value] = (lookup[value] || 0) + 1
        }
        for (let value of string2) {
            if (!lookup[value]) {
                return false
            }
            lookup[value] -= 1
        }

        return true
    }

    console.log(isAnagram('cat', 'act'))
}

//find the longest consecutive repeating characters in string

{

    let string = 'aabbbbbccdbb'
    function longestRepeating(string) {
        let currentletter = string[0]
        let currentlength = 0;
        let maxlength = 0;
        let maxchar = ''
        let endindex = 0;
        for (i = 0; i < string.length; i++) {
            if (string[i] == currentletter) {
                currentlength++
            }
            else {
                currentletter = string[i]
                currentlength = 1
            }
            if (currentlength > maxlength) {
                maxlength = currentlength;
                maxchar = currentletter
                endindex = i
            }
        }
        const result = string.slice(endindex - maxlength + 1, endindex + 1)
        return { char: maxchar, count: maxlength, result: result }
    }

    console.log(longestRepeating(string))
}