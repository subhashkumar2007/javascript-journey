


// ------------------------------------------------------------* sum from 1 to N *------------------------------------------------------

function sumNumbers(num){
    let sum = 0;
    for (let i = 1; i <= num; i++){
        sum += i;
    }
    return sum;
}


console.log("output ", sumNumbers(5));

