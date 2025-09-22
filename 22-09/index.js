const express = require("express")
const app = express();

app.use((req, res, next) => {
    console.log("middleware chala  ")
    next()
})
app.use((req, res, next) => {
  console.log("Request URL:", req.url);
  next(); 
});


app.get("/", (req, res) => {
    res.send("Welcome to Home Page!");
});

app.get("/about", (req, res, next) => {
    console.log("middleware 2 chala about page pr");
    next()
}, (req, res) => {
    res.send("this is about page")

});

app.get('/profile/:username', (req, res) => {
    res.send(`this profile ${req.params.username}`)
})


app.listen(3000, () => {
    console.log("Server running on port 3000");
});