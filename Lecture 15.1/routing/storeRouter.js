// Local Module
const storeController = require('../controller/storeController');

// External Module
const express = require('express');
const storeRouter = express();


storeRouter.get('/', storeController.welcome);
storeRouter.get('/home', storeController.getHomes);
storeRouter.get('/home/:homeId', storeController.getDetails);

// favourites routing
storeRouter.get('/favourites', storeController.getFavourites);
storeRouter.post('/favourites', storeController.postAddToFavourites);
storeRouter.post('/delete-favourites/:homeId', storeController.postDeleteFavourites);

storeRouter.get('/bookings', storeController.getBookings);

module.exports = storeRouter;