//Based on ight color, give appropraite instruction:
//Red=stop
//Yello=Slow down
//Green=go
//Any other= Invalid light color

const prompt = require('prompt-sync')();

let color = (prompt("Enter the color for instructions: "));
let result = ""
if(color==="red"){
    console.log("Stop at the red light")
}
else
    if(color==="yellow"){
        console.log("Slow down on the color yellow light");
    }
else
    if(color==="green"){
        console.log("Go on the color green light");
    }
else{
    console.log("Invalid Light Color")
}