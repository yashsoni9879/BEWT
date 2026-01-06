const express=require("express")

const app=express()



app.get("/",(req,res)=>{
    res.send("Home page")
})

app.get("/About",(req,res)=>{
    res.send("About page")
})

app.get("/Contact",(req,res)=>{
    res.send("Contact page")
})

app.use((req,res)=>{
    res.send("eror 404 page not found")

})


app.listen(3000,()=>{
    console.log("server started at 3000 port")
})