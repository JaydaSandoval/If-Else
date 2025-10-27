//Calculate BMI category based on BMI value:
//Below 18.5: Undeweight
//18.5-24.9: Normal weight
//25-29.9: Overweight
//30+:Obese

const prompt = require('prompt-sync')();

let value = parseInt(prompt("Enter your BMI value: "));
let result = ""
if(value<=18.5){
    console.log("Your BMI value: Underweight");
}
else
    if(value<=18.6 && value>=24.9){
        console.log("Your BMI value: Normal Weight");
    }
else
    if(value<=25 && value<=29.9){
    console.log("Your BMI value: Overweight");
}
else
    if(value>=30){
        console.log("Your BMI value: Obese");
    }
