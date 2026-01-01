//1 : let, const    
//const la hang so, gia tri khong thay doi
const PI = 3.14;
const Max_USER = 100;

// 2: arrow function
const addTwoNumber = (a: number, b: number): number =>{
    return a + b
}

// 3: template string
let name1 = "John"
let age1 = 31

let message = `Hello ${name1}, you are ${age1} years old`
console.log(message)

// 4: destructuring

const person = {
    name: "John",
    age: 28,
    gender: "Male",
    occupation: "Developer"
}

const{name: namePerson, age} = person
console.log(namePerson, age)

const colors = ["red", "blue", "green"]
const [redColor, blueColor] = colors
console.log(redColor, blueColor)

//5: Default parameter
// - Lam cho ham de doc hon, ngan gon hon
// - maintain nhung ham co san ma muon them logic moi vao 
const greet = (name: string = "Unknown"): void => {
    console.log(`Hello ${name}`)
}
greet('Jun')

//6: Rest Parameter
// it dung trong playwright
// thu thap cac parameter thanh 1 mang trong ham
const sumAll =(...numbers: number[]): number => {
    let total = 0
    for (let num of numbers){
        total += num
    }
    return total
}
console.log(sumAll(5,6))
console.log(sumAll(7,8,9))
console.log(sumAll(11,12,13,14))

//7: spread operator
// gop nhieu mang -> 1 mang, gop nhieu object -> 1 object
// TH1: gop nhieu mang -> 1 mang
const array1 = [1,2,3]
const array2 = [4,5,6]
const arrayMerge = [...array1, ...array2]
console.log(arrayMerge)