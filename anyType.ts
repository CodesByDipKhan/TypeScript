try{
let myAny : any;
myAny = 101;
myAny = "Dip Khan";
myAny = true;
myAny = [10,20,30];
}catch(err){
    console.log(err);
}
finally{
    console.log("Program is executed successfully.");
}