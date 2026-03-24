var userInfo = function (userId) {
    return userId;
};
var result1 = userInfo(101);
var result2 = userInfo("101");
console.log(result1);
console.log(typeof (result1));
console.log(result2);
console.log(typeof (result2));
