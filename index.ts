let userName:string = "MD.Wahiduzzaman Khan Dip";
let userAge:number = 24;
let isActivated:boolean = true;
let firstName:string = "Dip";
let lastName:string = " Khan";
let fullName:string = firstName.concat(lastName);

console.log(`Name is ${userName} and age is ${userAge}`);
console.log(isActivated);
console.log(`Fullname is ${fullName}`);
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
console.log(fullName.split(" "));

let display = ():void =>{
    console.log("Welcome to TypeScript Programming.");
}
display();

