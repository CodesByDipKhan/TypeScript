let userInfo = (userId:(string|number)) =>{
    return userId;
}
let result1:(string|number) = userInfo(101);
let result2:(string|number) = userInfo("101");

console.log(result1);
console.log(typeof(result1));
console.log(result2);
console.log(typeof(result2));