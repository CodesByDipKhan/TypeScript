"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var studentModule_1 = require("./studentModule");
var teacherModule_1 = require("./teacherModule");
var displayStudentInfo = function () {
    console.log("Student's name : ".concat(studentModule_1.studentName, " and age : ").concat(studentModule_1.studentAge, " "));
};
var displayTeacherInfo = function () {
    console.log("Teacher's name : ".concat(teacherModule_1.teacherName, " and age : ").concat(teacherModule_1.teacherAge));
};
displayStudentInfo();
displayTeacherInfo();
