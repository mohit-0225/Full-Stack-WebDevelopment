const express = require('express')

const mongoose = require('mongoose')

const app = express ()


app.get("/",(req,res)=>{
    res.send("hello server")

})

mongoose.connect("mongodb+srv://mohitjoshi65766_db_user:admin123@mohit.ukgy2ih.mongodb.net/").then(()=>{
    console.log(`databes is connected`)
})
.catch((err)=>{
    console.log(err)
})


const PORT =5500
app.listen(PORT,()=>{
    console.log(`server running on ${5500}`)
})