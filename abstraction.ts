abstract class Person1{
    name : string;
    age : number;

    constructor(name:string,age:number){
        this.name = name;
        this.age = age;
    }

    abstract display() : void;
}

class Student1 extends Person1{
    id : number;

    constructor(name:string,age:number,id:number){
        super(name,age);
        this.id = id;
    }

    display(): void {
        console.log(`Name : ${this.name} , Age : ${this.age} , ID : ${this.age}`);
    }
}

let std1 = new Student1("ABC",22,101);
let std2 = new Student1("PQR",23,102);
let std3 = new Student1("XYZ",24,103);

std1.display();
std2.display();
std3.display();