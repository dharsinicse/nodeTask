const express = require("express");
const {middle, errMiddle} = require("./postMiddle");

const app = express();

app.use(express.json());

app.post("/",middle)

app.use(errMiddle);
app.listen(5000,()=>{
    console.log("Server is running");
    
})