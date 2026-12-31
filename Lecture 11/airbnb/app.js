const express=require('express');
const app= express()
const hostRouter=require('./routes/hostRouter')
const path= require('path');

app.use(express.static(__dirname));

app.get("/",(req,res,)=>{
    console.log(req.url,req.method);
    res.sendFile(path.join(__dirname,'views','welcome.html'))
})

app.use("/host",hostRouter);

app.use((req,res,next)=>{
    console.log(req.url,req.method);
    res.status(404).sendFile(path.join(__dirname,'views','404page.html'));
})

let PORT=3001;
app.listen(PORT,()=>{
    console.log(`the server is running at http:/localhost:${PORT}`);
})