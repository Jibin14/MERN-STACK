import express from "express";
const app = express();
const PORT = 4000;
app.get('/users',(req,res)=>{
    res.send("user list")
})
app.get('/products',(req,res)=>{
    res.send("product list")
})
app.get('/students',(req,res)=>{
    res.send("students lists")
})
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
    
})