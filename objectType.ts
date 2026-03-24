let myObj : object[];
myObj = [];

let myObj1:object = {
    uName : "ABC",
    uId : 101
}
let myObj2:object = {
    uName : "PQR",
    uId : 102
}
let myObj3:object = {
    uName : "XYZ",
    uId : 103
}

myObj.push(myObj2);
myObj.unshift(myObj1);
myObj.push(myObj3);

console.log(myObj);
for(let x of myObj){
    console.log(x);
}
