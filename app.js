const http=require('http')

const server=http.createServer((req,res)=>{
if(req.url=="/home"){
    res.end("this is angamaly")
}
if(req.url=='/profile'){
    res.end("this is not angamaly")
}
})

server.listen(3000)