const Home = require("../models/homes");
const Favourites = require("../models/favourites");

exports.welcome = (req, res, next) => {
  // updated controller according to db promise
  Home.fetchAll().then(([registeredHomes,fields]) => {
    res.render("./store/welcome", {
      registeredHomes: registeredHomes,
      pageTitle: "Airbnb Home",
      currentPage: "welcome",
    }) ;
})
};

exports.getHomes = (req, res, next) => {
  // updated controller according to db promise
  Home.fetchAll().then(([registeredHomes,fields])=>{
      res.render("./store/home", {
      registeredHomes: registeredHomes,
      pageTitle: "Airbnb Home",
      currentPage: "home",
    });
}) 
}

exports.getBookings = (req, res) => {
  res.render("./store/bookings", {
    pageTitle: "My Bookings",
    currentPage: "bookings",
  });
};

exports.getDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId).then((homes) => {
    const home = homes[0];
    if(!home){
      res.redirect('/home')
    }
    res.render("./store/home-detail", {
      home: home,
      pageTitle: "Home Details",
      currentPage: "home",
    });
})
};

exports.postAddToFavourites = (req, res, next) => {
  Favourites.addToFavourites(req.body.id, (error) => {
    if (error) {
      console.log("Error while making favorite",error);
    }
    res.redirect("/favourites");
  });
};

exports.getFavourites = (req, res, next) => {
  Favourites.getFavourites((favourites) => {
    Home.fetchAll((registeredHomes) => {
      const favouriteHomes = registeredHomes.filter(home => favourites.includes(home.id));
      res.render("./store/favourite-list", {
        pageTitle: "Favourites Homes",
        currentPage: "favourites",
        favourites: favouriteHomes,
      });
  });
    });
  }

exports.postDeleteFavourites = (req,res,next) =>{
  const homeId = req.params.homeId;
  Favourites.deleteFavourites(homeId,(error)=>{
    if(error){
      console.log("Error while deleting Favourites",error);
    }
    res.redirect("/favourites");
  });
}