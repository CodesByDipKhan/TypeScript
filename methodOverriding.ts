class Person{
    display(){
        console.log("This is a parent class");
    }
}
class Student extends Person{
    display(){
        super.display();
        console.log("This is a child class.");
    }
}

let obj:Person;
obj = new Person();
obj.display();
obj = new Student();
obj.display();