//Rate credit score and provide advice:
//800-850: "Exceptional - Best rates available"
// 740-799: "Very Good - Better than average"
// 670-739: "Good - Near or above average"
// 580-669: "Fair - Below average"
// 300-579: "Poor - Credit may be denied"
// Invalid if outside 300-850 range

const prompt = require('prompt-sync')();

let score = parseInt("Enter your Score: ");
let result= ""
if(score>=800 && score<=850){
    console.log("Exceptiona; - Best rates available");
}
else 
    if(score>=740 && score<=799){
        console.log("Very Good - Better than average");
    }
    if(score>=670 && score<=739){
        console.log("Good - Near or above average");
    }
    if(score>=580 && score<=669){
        console.log("Fair - Below average");
    }
    if(score>=300 && score<=579){
        console.log("Poor - Credit may be denied");
    }
else{
    console.log("Invalid Score");
}