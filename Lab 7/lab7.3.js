const http = require('http')

const fs = require('fs')

const server = http.createServer((req,res)=>{

    res.writeHead(200,{"Content-type":"text/plain"})

    if(req.url === '/')
    {
       fs.readFile('Home.txt',(err,data)=>{
        if(err){
            console.log("ERROR = ",err)
        }
            res.end(data)
       }) 
    }

    if(req.url === '/about')
    {
       fs.readFile('about.txt',(err,data)=>{
        if(err){
            console.log("ERROR = ",err)
        }
            res.end(data)
       }) 
    }


    if(req.url === '/service')
    {
       fs.readFile('service.txt',(err,data)=>{
        if(err){
            console.log("ERROR = ",err)
        }
            res.end(data)
       }) 
    }

    if(req.url === '/contact')
    {
       fs.readFile('contact.txt',(err,data)=>{
        if(err){
            console.log("ERROR = ",err)
        }
            res.end(data)
       }) 
    }
})

server.listen(3000,()=>{
    console.log("Server at Port 3000")
})