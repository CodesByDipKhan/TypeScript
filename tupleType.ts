let myTuple : [string,number];
myTuple = ["PQR",102];
myTuple.unshift("ABC",101);
myTuple.push("XYZ",103);

let myArr = myTuple as Array<string | number>;

console.log(myTuple);
console.log(typeof(myTuple));
console.log(typeof(myArr));
console.log(myTuple.length);
console.log(myTuple[0]);
console.log(myTuple[1]);
console.log(myArr[2]);
console.log(myArr[3]);
console.log(myArr[4]);
console.log(myArr[5]);
