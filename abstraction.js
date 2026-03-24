var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Person1 = /** @class */ (function () {
    function Person1(name, age) {
        this.name = name;
        this.age = age;
    }
    return Person1;
}());
var Student1 = /** @class */ (function (_super) {
    __extends(Student1, _super);
    function Student1(name, age, id) {
        var _this = _super.call(this, name, age) || this;
        _this.id = id;
        return _this;
    }
    Student1.prototype.display = function () {
        console.log("Name : ".concat(this.name, " , Age : ").concat(this.age, " , ID : ").concat(this.age));
    };
    return Student1;
}(Person1));
var std1 = new Student1("ABC", 22, 101);
var std2 = new Student1("PQR", 23, 102);
var std3 = new Student1("XYZ", 24, 103);
std1.display();
std2.display();
std3.display();
