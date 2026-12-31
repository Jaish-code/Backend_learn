const Home = require("../models/homes");
const Favorites = require("../models/favourites");

exports.welcome = (req, res) => {
  Home.fetchAll((registeredHomes) => {
    res.render("./store/welcome", {
      registeredHomes: registeredHomes,
      pageTitle: "Airbnb Home",
      currentPage: "welcome",
    });
  });
};

exports.getHomes = (req, res) => {
  Home.fetchAll((registeredHomes) => {
    res.render("./store/home", {
      registeredHomes: registeredHomes,
      pageTitle: "Airbnb Home",
      currentPage: "home",
    });
  });
};

exports.getBookings = (req, res) => {
  res.render("./store/bookings", {
    pageTitle: "My Bookings",
    currentPage: "bookings",
  });
};


exports.getDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId, (homes) => {
    res.render("./store/home-detail", {
      homes: homes,
      pageTitle: "Home Details",
      currentPage: "home",
    });
    console.log(Array.isArray(homes));
  });
};


exports.getFavourites = (req, res,next) => {

  res.render("./store/favorite-list", {
    pageTitle: "My Favorites",
    currentPage: "favorites",
  });
};

exports.saveFavourites = (req, res, next) => {
};
