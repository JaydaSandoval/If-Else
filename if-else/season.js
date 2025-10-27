//Determine the season based on month number (1-12)
//12, 1, 2=winter
//3,4,5,=Spring
//6,7,8=summer
//9,10,11=fall
//Invalid for any other nunber

const prompt = require('prompt-sync')();

let month = parseInt(prompt("Enter the number of the season: "));
let result = ""
if(month===12 || month===1 && month===2){
    console.log("The season is winter");
}
else   
    if(month===3 || month===4 || month===5){
        console.log("The season is spring");
    }
else 
    if(month===6 || month===7 || month===8){
        console.log("The season is summer");
    }
else
    if(month===6||month===7||month===8){
        console.log("The season is fall");
    }
else{
    console.log("Invalid Months")
}  