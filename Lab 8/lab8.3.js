const express=require("express")
const app=express()

const fs = require('fs')

app.get("/",(req,res)=>{
    fs.readFile('home.txt',(err,data)=>{
        if(err)
        {
            console.log("Error ",err)
        }
            res.send(data);
    })

})

app.get("/contact",(req,res)=>{
    fs.readFile('contact.txt',(err,data)=>{
        if(err)
        {
            console.log("Error ",err)
        }
            res.send(data)
        
    })
    
})



app.listen(4000,()=>{
    console.log("Server at Port 4h000")
})