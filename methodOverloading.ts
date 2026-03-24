class methodOverload{
    display(num:number):void;
    display(txt:string):void;
    display(element : number | string):void{
        console.log(element);
    }
}

let obj = new methodOverload();
obj.display(100);
obj.display("Hello World");