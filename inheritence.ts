class Person{
    name : string;
    age : number;

    constructor(name:string,age:number){
        this.name = name;
        this.age = age;
    }

    display() : void{
        console.log(`Name : ${this.name} and age : ${this.age}`);
    }
}

class Student extends Person{
    id : number;
    constructor(name:string,age:number,id:number){
        super(name,age);
        this.id = id;
    }

    display(): void {
        console.log(`Name : ${this.name} , Age : ${this.age} , ID : ${this.id} `);
    }
}

let obj1 = new Student("ABC",21,1);
obj1.display();
let obj2 = new Student("PQR",22,2);
obj2.display();
let obj3 = new Student("XYZ",23,3);
obj3.display();