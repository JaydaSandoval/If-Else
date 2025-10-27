//Calculate tax percentage based on anuual income
//$0 - $10,000: 0% (No tax)
// $10,001 - $30,000: 10%//
//  $30,001 - $60,000: 20%
// $60,001 - $100,000: 30%
// Above $100,000: 40%

const prompt = require('prompt-sync')();

let tax = parseInt(prompt("Enter your annual income: "));
let result= ""
if(tax>=0 && tax<=10000){
    console.log("You will recieve: none");
}
else
    if(tax>=10001 && tax<=30000){
        console.log("You will recieve: 10%")
    }
    if(tax>=30001 && tax<=60000){
        console.log("You will recieve: 20%")
    }
    if(tax>=60001 && tax<=100000){
        console.log("You will recieve: 30%")
    }
    if(tax>=100000){
        console.log("You will recieve: 40%")
    }