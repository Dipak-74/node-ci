const express=require('express')

const app=express()

app.get("/",(req,res)=>{
    res.send(" Home api is godd api")
})

app.listen(3000,"0.0.0.0",()=>{
    console.log("Server Started");
    
})