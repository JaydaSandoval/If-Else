//Classify a person into the age groups
//0-12: Child
//13-19: Teenager
//20-59: Adult
//60+:Senior

const prompt = require('prompt-sync')();

let age = parseInt(prompt("Enter your age: "));
let result = ""
if(age>=0 && age<=12){
    console.log("You are in the age group: Child");
}
else
    if(age>=13 && age<=19){
    console.log("You are in the age group: Teenager");
    }
else
    if(age>=20 && age<=59){
    console.log("You are in the age group: Adult");
    }
else
    if(age>=60){
    console.log("You are in the age group: Senior");
    }