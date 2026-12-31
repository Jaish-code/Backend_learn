// Local Module
const storeController = require('../controller/storeController');

// External Module
const express = require('express');
const storeRouter = express();


storeRouter.get('/', storeController.welcome);
storeRouter.get('/home', storeController.getHomes);
storeRouter.get('/bookings', storeController.getBookings);
storeRouter.get('/favorites', storeController.getFavorites);
storeRouter.get('/home/:homeId', storeController.getDetails)

module.exports = storeRouter;