


// -------------------------------------* Even or Odd funnction *---------------------------------------------------

function evenOrOdd(num){
    if(num % 2 === 0){
        console.log("The number is even.");
    } else {
        console.log("The number is odd.");
    }
}

evenOrOdd(12);

console.log(" ");
// ------------* second way *--------------

function evenOrOdd2(num){
    if(num % 2 === 0){
        return "even";
    } else {
        return "odd";
    }
}

console.log(evenOrOdd2(5));
console.log(evenOrOdd2(90));


