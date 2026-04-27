console.log("0");
console.log("1");
console.log("2");
console.log("3");
console.log("4");

// for( var i = 0;i<5;i++){
//     console.log(i);
// }
console.log("------------------");

var person = {
    firstName:"Lavdim",
    lastName:"Gashi",
    age :16
};
var text = '';

var z;
for(z in person){
    text = text + person[z] + " ";
}
console.log(text);

console.log("-----------------------");
var names = ["saimir","dion","lavdim"];
var y;
for(y of names){
    console.log(y);
}
console.log("----------------------");
var txt = "javasrcipt";
var x;
for(x of txt){
    console.log(x);
    
}


