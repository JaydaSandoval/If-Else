//Write an IF-ELSE-IF statement to classify temperature:
//Above 30: Hot
//20 to 30: Warm
//10 to 19: Cool
//Below 10: Cold

const prompt = require('prompt-sync')();

let temp = parseInt(prompt("What is the temperature? "));
let result = "";

if(temp>=30){
    console.log("The temperature is " + temp + " is Hot");
    }

else
    if(temp>=20 && temp<30){
        console.log("The temperature set " + temp + " is Warm"); 
    }
else
    if(temp>=10 && temp<19){
        console.log("The tempurature " + temp + " is Cool");
    }
else
    if(temp<=10){
        console.log("The tempurature " + temp + " is Cold");
    }