interface IUser{
    display : () =>string;
}
class User implements IUser{
    private name : string;
    private age : number;
    constructor(name:string,age:number){
        this.name = name;
        this.age = age;
    }
    display = () =>{
        return `Name : ${this.name} and Age : ${this.age}`;
    }
}

let obj1 = new User("ABC",22);
let result1 = obj1.display();
console.log(result1);