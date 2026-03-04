const express = require("express")
const cors = require("cors") 

const app = express()

var email = "harishkumar@gmail.com"
var pass = "Anaswara123"

app.use(cors())

app.use(express.json())


app.post("/login",function(req,res){
    console.log(req.body.username)
    console.log(req.body.password)
    if(req.body.username===email && req.body.password===pass)
    {
        res.send(true)
    }else
    {
        res.send(false)
    }
})

app.listen(2000,function(){
    console.log("Server Started....")
})