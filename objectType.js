var myObj;
myObj = [];
var myObj1 = {
    uName: "ABC",
    uId: 101
};
var myObj2 = {
    uName: "PQR",
    uId: 102
};
var myObj3 = {
    uName: "XYZ",
    uId: 103
};
myObj.push(myObj2);
myObj.unshift(myObj1);
myObj.push(myObj3);
console.log(myObj);
for (var _i = 0, myObj_1 = myObj; _i < myObj_1.length; _i++) {
    var x = myObj_1[_i];
    console.log(x);
}
