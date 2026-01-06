const express=require("express")

const app=express()

app.use(express.json())

app.get("/user/:id",(req,res)=>{
    res.send(req.params.id)
})

app.get("/user",(req,res)=>{
    res.send(req.query)
})

app.post("/",(req,res)=>{
    const {name,email,password}=req.body 
    res.send(`Name:${name},Email:${email},password:${password}`)
})

app.use((req,res)=>{
    res.send("eror 404 page not found")

})

app.listen(3000,()=>{
    console.log("server started at 3000 port")
})