let userInfo1 : () =>void;
let userInfo2 : (name: string) => void;
let userInfo3 : (name:string, age:number) =>void;

userInfo1 = () =>{
    console.log(`Dip khan is 24 years old.`);
}
userInfo2 = (name : string) =>{
    console.log(`${name} is 24 years old.`);
}
userInfo3 = (name:string, age:number) =>{
    console.log(`${name} is ${age} years old.`);
}

userInfo1();
userInfo2("Dip Khan");
userInfo3("Dip Khan",24);