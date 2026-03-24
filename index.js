var userName = "MD.Wahiduzzaman Khan Dip";
var userAge = 24;
var isActivated = true;
var firstName = "Dip";
var lastName = " Khan";
var fullName = firstName.concat(lastName);
console.log("Name is ".concat(userName, " and age is ").concat(userAge));
console.log(isActivated);
console.log("Fullname is ".concat(fullName));
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
console.log(fullName.split(" "));
var display = function () {
    console.log("Welcome to TypeScript Programming.");
};
display();
