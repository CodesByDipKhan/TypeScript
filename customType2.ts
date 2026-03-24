type requestType = "Get" | "Post";

let requestHandler = (req : requestType) =>{
    console.log(req);
}

requestHandler("Get");
requestHandler("Post");