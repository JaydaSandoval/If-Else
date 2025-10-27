//Determine the state of water based on the temperature(Celsuis)
//Below 0=ice(solid)
//0-99: water(liquid)
//100+:Steam(gas)

const prompt = require('prompt-sync')();

let water = parseInt(prompt("Enter the temperature of the water: "));
let result = ""
if(water<=0){
    console.log("The water is ice");
}
else
    if(water>=1 && water<=99){
        console.log("The water is iquid")
    }
    if(water>=100){
        console.log("The water is steam")
    }