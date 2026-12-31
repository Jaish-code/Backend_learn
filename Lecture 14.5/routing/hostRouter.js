// local Module
const rootDir = require('../utils/path');
const hostController = require('../controller/hostController');

// External Module
const express=require('express');

const hostRouter = express();

hostRouter.use(express.urlencoded());

hostRouter.get('/add-home', hostController.getAddHome);
hostRouter.post('/add-home', hostController.postAddHome);

// for editing home
hostRouter.get('/edit-home/:homeId', hostController.getEditHome);
hostRouter.post('/edit-home', hostController.postEditHome);

hostRouter.get('/host-home-list', hostController.hostHomeList);

module.exports = hostRouter;