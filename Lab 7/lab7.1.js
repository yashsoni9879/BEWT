const http=require('http')

const server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/html"})

    if(req.url==='/')
    {
        res.end('Hello world')
    }
})
server.listen(1000,()=>{
    console.log('Server is running on port 3000')
})