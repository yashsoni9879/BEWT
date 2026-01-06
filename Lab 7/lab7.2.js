const http=require('http')

const server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/html"})
    if(req.url==='/')
    {
        res.end('Home page')
    }
    else if(req.url==='/about')
    {
        res.end('About page')
    }
    else if(req.url==='/contact')
    {
        res.end('Contact page')
    }
    else if(req.url==='/services')
    {
        res.end('Services page')
    }
    else{
        res.end('404 page not found')
    }
})

server.listen(3000,()=>{
    console.log('Server is running on port 3000')
})