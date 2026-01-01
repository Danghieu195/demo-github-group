function sumThreeNumber(a: number, b:number, c:number): number {
    let sum: number = a + b + c;
    return sum;
}

function mutiplyNumber(a: number, b: number): number{
    return a * b;
}

// tinh tong cac so chan trong mang
function sumEven(a: number[]): number{
    let sum: number = 0;
    for ( let number of a){
        if(number % 2 == 0){
            sum += number;
        }
    }
    return sum;

}

export{
    sumThreeNumber,
    mutiplyNumber,
    sumEven
}