// const http = require("http");

// const Server = http.createServer((req, res) => {
//   res.end("hello how are you ");
// });

// const PORT = 5500;
// Server.listen(PORT, () => {
//   console.log(`server started on port : ${PORT}`);
// });


//------------------
// express

const express = require ('express')

const app = express()

app.get("/",(req,res)=>{
  res.send("hello")
})

//get

app.get("/home",(req,res)=>{
  res.status(200).json({'msg':'welcome home get' })
  res.end();
})

//post

app.post("/home",(req,res)=>{
  res.status(200).json({'msg':'welcome home post' })
  res.end();
})

const PORT = 5500
app.listen(5500,()=>{
  console.log(`server started on port : ${PORT}`)
})