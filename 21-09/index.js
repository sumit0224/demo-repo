const express = require("express")

const app = express()

app.set("view engine", "ejs")

app.get("/", (req, res)=>{
    res.send("home page")
})
app.get("/login", (req, res)=>{
    res.send("this is login page")
})
app.get('/about',(req,res)=>{
    res.send("this is about page")
})

app.post("/login", (req, res)=>{
    res.send("loging succesfull")
})

app.listen(4000, ()=>{
    console.log('my server is running on port 4000');
    
})

