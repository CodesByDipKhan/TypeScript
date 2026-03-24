type myCustomType = {uName : string, uId:number};
let myObj : myCustomType[];
myObj = [];

let myObj1 : myCustomType = {
    uName : "ABC",
    uId : 101
}
let myObj2 : myCustomType = {
    uName : "PQR",
    uId : 102
}
let myObj3 : myCustomType = {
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
