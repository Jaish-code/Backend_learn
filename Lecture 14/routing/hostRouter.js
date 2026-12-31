// local Module
const rootDir = require('../utils/path');
const hostController = require('../controller/hostController');

// External Module
const express=require('express');

const hostRouter = express();

hostRouter.get('/form', hostController.getAddHome);

hostRouter.use(express.urlencoded());
    
hostRouter.post('/submit-details', hostController.homeAdded);

hostRouter.get('/host-home-list', hostController.hostHomeList);

module.exports = hostRouter;