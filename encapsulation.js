var Student = /** @class */ (function () {
    function Student() {
        console.log("A new student profile is created");
    }
    Student.prototype.setStudentName = function (name) {
        this.name = name;
    };
    Student.prototype.setStudentId = function (id) {
        this.id = id;
    };
    Student.prototype.getStudentInfo = function () {
        console.log("Name : ".concat(this.name, " and ID : ").concat(this.id));
    };
    return Student;
}());
var obj1 = new Student();
obj1.setStudentName("ABC");
obj1.setStudentId(101);
obj1.getStudentInfo();
var obj2 = new Student();
obj2.setStudentName("PQR");
obj2.setStudentId(102);
obj2.getStudentInfo();
var obj3 = new Student();
obj3.setStudentName("XYZ");
obj3.setStudentId(103);
obj3.getStudentInfo();
