 //import ham sumThreeNumber tu module.ts
 import{sumThreeNumber,mutiplyNumber, sumEven} from './module.ts'
 
 let resultSum = sumThreeNumber(10, 20, 30)
 console.log(resultSum)


 let resultMutiply = mutiplyNumber(5,5)
 console.log(resultMutiply)

 let arrNumber: number[] = [7, 8, 9, 10, 11]
 let resultSumEven = sumEven(arrNumber)
 console.log(resultSumEven)

 // Khai bao bien
//  let username: string = "Nguyen Van A"
//  let age: number = 30
//  let price: number = 30.45

//  let isActive: boolean = true
//  let email: any = "nguyenvana@example.com"
//  let quantity: any = 10

//  let food: string[] = ["Chicken" , "Beef", "Pork"]

//  let numbers: number[] = [1, 5, 24, 512, 1231]

//  console.log(username);
//  console.log(price)

 // Khai bao ham (function)
//  function sumTwoNumber(number1: number, number2: number): number {
//         return number1 + number2;
//  }

//  let result = sumTwoNumber(3,9);
//   console.log(result);

  function sumArrayNumber(): number {
        let numbers: number[] = [2, 2, 5, 6, 123, 15]
        let sum: number = 0
        // for(let i = 0; i < number.length; i++) {
        //     sum += number[i];
        // }
        for(let number of numbers){
            sum += number
        }
        return sum;
  }

  let total = sumArrayNumber()
  console.log(total)

