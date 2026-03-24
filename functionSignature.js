var userInfo1;
var userInfo2;
var userInfo3;
userInfo1 = function () {
    console.log("Dip khan is 24 years old.");
};
userInfo2 = function (name) {
    console.log("".concat(name, " is 24 years old."));
};
userInfo3 = function (name, age) {
    console.log("".concat(name, " is ").concat(age, " years old."));
};
userInfo1();
userInfo2("Dip Khan");
userInfo3("Dip Khan", 24);
