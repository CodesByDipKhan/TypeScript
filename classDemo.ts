class User{
    userName : string;
    userAge : number;

    constructor(userName:string,userAge:number){
        this.userName = userName;
        this.userAge = userAge;
    }

    display() : void{
        console.log(`Username : ${this.userName} and Age is : ${this.userAge}`);
    }
}

let u1 = new User("ABC",24);
u1.display();

let u2 = new User("PQR",24);
u2.display();

let u3 = new User("XYZ",24);
u3.display();