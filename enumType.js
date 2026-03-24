var myEnum1;
(function (myEnum1) {
    myEnum1[myEnum1["ABC"] = 1] = "ABC";
    myEnum1[myEnum1["PQR"] = 3] = "PQR";
    myEnum1[myEnum1["XYZ"] = 4] = "XYZ";
})(myEnum1 || (myEnum1 = {}));
console.log(myEnum1);
console.log(myEnum1.ABC);
console.log(myEnum1.PQR);
console.log(myEnum1.XYZ);
var myEnum2;
(function (myEnum2) {
    myEnum2["January"] = "Jan";
    myEnum2["February"] = "Feb";
    myEnum2["March"] = "Mar";
})(myEnum2 || (myEnum2 = {}));
console.log(myEnum2);
console.log(myEnum2.January);
console.log(myEnum2.February);
console.log(myEnum2.March);
var MyEnum3;
(function (MyEnum3) {
    MyEnum3["uName"] = "Dip Khan";
    MyEnum3[MyEnum3["uId"] = 101] = "uId";
})(MyEnum3 || (MyEnum3 = {}));
console.log(MyEnum3);
console.log(MyEnum3.uName);
console.log(MyEnum3.uId);
