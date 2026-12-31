const {registeredHomes}= require('./hostRouter');

const express = require('express');
const storeRouter = express();

storeRouter.get('/',(req,res,next)=>{
    res.render('welcome',{registeredHomes:registeredHomes, pageTitle: 'Home'});
})

module.exports = storeRouter;