//Classify blood pressure (systolic/diastolic in mmHg)
//Systolic < 120 AND Diastolic < 80: "Normal"
// Systolic 120-129 AND Diastolic < 80: "Elevated"
// Systolic 130-139 OR Diastolic 80-89: "High BP Stage 1"
// Systolic 140-180 OR Diastolic 90-120: "High BP Stage 2"
// Systolic > 180 OR Diastolic > 120: "Hypertensive Crisis"

const prompt = require('prompt-sync')();

let systolic = parseInt(prompt("Enter your systolic pressure: "));
let diastolic = parseInt(prompt("Enter your diastolic pressure: "));
let result="";

if(systolic <=120 && diastolic <=80){
    console.log("Your levels are normal")
}
else
    if(systolic>=121 && systolic<=129 && diastolic<=80){
        console.log("Your levels are elevated")
    }
    if(systolic>=130 && systolic<=139 && diastolic>=80 && diastolic<=89){
        console.log("Your levels are in High BP Stage 1")
    }
    if(systolic>=140 && systolic<=180 && diastolic>=90 && diastolic<=120){
        console.log("Your levels are in High BP Stage 2")
    }
    if(systolic>180 || diastolic>=120){
        console.log("Your level is Hypertensive Crisis")
    }