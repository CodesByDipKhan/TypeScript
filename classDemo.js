var User = /** @class */ (function () {
    function User(userName, userAge) {
        this.userName = userName;
        this.userAge = userAge;
    }
    User.prototype.display = function () {
        console.log("Username : ".concat(this.userName, " and Age is : ").concat(this.userAge));
    };
    return User;
}());
var u1 = new User("ABC", 24);
u1.display();
var u2 = new User("PQR", 24);
u2.display();
var u3 = new User("XYZ", 24);
u3.display();
