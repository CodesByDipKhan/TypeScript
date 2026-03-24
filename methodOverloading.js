var methodOverload = /** @class */ (function () {
    function methodOverload() {
    }
    methodOverload.prototype.display = function (element) {
        console.log(element);
    };
    return methodOverload;
}());
var obj = new methodOverload();
obj.display(100);
obj.display("Hello World");
