class Student{
    private name:string;
    private id:number;
    constructor(){
        console.log("A new student profile is created");
    }
    setStudentName(name:string):void{
        this.name=name;
    }
    setStudentId(id:number):void{
        this.id=id;
    }
    getStudentInfo():void{
        console.log(`Name : ${this.name} and ID : ${this.id}`);
    }
}
let obj1 = new Student();
obj1.setStudentName("ABC");
obj1.setStudentId(101);
obj1.getStudentInfo();
let obj2 = new Student();
obj2.setStudentName("PQR");
obj2.setStudentId(102);
obj2.getStudentInfo();
let obj3 = new Student();
obj3.setStudentName("XYZ");
obj3.setStudentId(103);
obj3.getStudentInfo();