import { studentName as sName, studentAge as sAge} from "./studentModule";
import { teacherName as tName, teacherAge as tAge } from "./teacherModule";

let displayStudentInfo = ():void =>{
    console.log(`Student's name : ${sName} and age : ${sAge} `);
}

let displayTeacherInfo = ():void =>{
    console.log(`Teacher's name : ${tName} and age : ${tAge}`);
}

displayStudentInfo();
displayTeacherInfo();