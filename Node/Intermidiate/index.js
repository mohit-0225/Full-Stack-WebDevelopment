const http = require('http')

const server = http.createServer((req,res)=>{
    res.end('hello server')
})

const port = 6677
server.listen(port,()=>{
    console.log(`server hass sterted in port : ${port}`)

})