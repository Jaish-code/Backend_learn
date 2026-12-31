//const http = require("http");
//const {requestHandler} =require('./handler');
//const server= http.createServer(app);
//These were the old method of creating server

const express= require('express')
const app= express();

app.use((req,res,next)=>{
    console.log(`First Dummy Middleware ${req.url} ${req.method}`);
    next();
})

app.use((req,res,next)=>{
    console.log(`Second Dummy Middleware ${req.url} ${req.method}`);
    next();
});

// app.use((req,res,next)=>{
//     console.log(`Third Dummy Middleware ${req.url} ${req.method}`);
//     res.send("<h1>Welcome in New Page</h1>");
// });

app.get("/",(req,res,next)=>{
    console.log(`Handling / for GET ${req.url} ${req.method}`);
    res.send("<p>This is slash Middleware</p>")
});
app.get("/contact-us",(req,res,next)=>{
    console.log(`Handling /contact-us for GET ${req.url} ${req.method}`);
    res.send(`<h1>Please Enter Your Details</h1>
      <form action="/contact-us" method="POST">
        <input type="text" name="name" placeholder="Enter Your Name Here">
        <input type="email" name="email" placeholder="Enter Your Email Here">
        <input type="submit" value="submit">
        </form>
        `)
});

app.post("/contact-us",(req,res,next)=>{
  console.log(`Handling /contact-us for POST ${req.url} ${req.method}`);
  res.send(`<h1>We will Contact you Shortly</h1>`);
})

const PORT = 30001;
app.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
