const express=require('express');
const hostRouter= express.Router();
const path=require('path');
const bodyParser= require('body-parser')

hostRouter.use(bodyParser.urlencoded());
module.exports= hostRouter;

hostRouter.get("/add-home",(req,res,next)=>{
    console.log(req.url,req.method);
    res.sendFile(path.join(__dirname,'../','views','addHome.html'));
})

hostRouter.post("/add-home",(req,res)=>{
    console.log(req.method,req.body);
    res.sendFile(path.join(__dirname,'../','views','homeAdded.html'));
})