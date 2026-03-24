var User = /** @class */ (function () {
    function User(name, age) {
        var _this = this;
        this.display = function () {
            return "Name : ".concat(_this.name, " and Age : ").concat(_this.age);
        };
        this.name = name;
        this.age = age;
    }
    return User;
}());
var obj1 = new User("ABC", 22);
var result1 = obj1.display();
console.log(result1);
