const express = require('express');
const hostRouter = express();

hostRouter.get('/add-home', (req,res,next)=>{
    res.render('addHome',{pageTitle:'Add Home'});
});

const registeredHomes =[];

hostRouter.post('/add-home',(req,res,next)=>{
    registeredHomes.push(req.body);
    res.render('homeAdded',{registeredHomes:registeredHomes,pageTitle:'Home Added'})
})

exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;