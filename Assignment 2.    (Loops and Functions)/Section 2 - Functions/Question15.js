


//----------------------------------------------* Largest of two numbers *------------------------------------------


function largestOfTwoNumbers( num1 , num2){
    if(num1 > num2){
        return num1;
    }else{
        return num2;
    }
}

console.log(largestOfTwoNumbers(5, 55));

// *------------- second way *--------------

function largestOfTwoNumbers2(num1 , num2){
    if(num1 > num2){
        console.log("the largest numbers is " , num1);
    } else {
        console.log("the largest number is ", num2);
    }
}

largestOfTwoNumbers2(103 , 1555);