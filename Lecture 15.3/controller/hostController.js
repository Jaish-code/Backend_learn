const Home = require("../models/homes");

exports.getAddHome = (req, res,next) => {
  res.render("./host/edit-home", {
    pageTitle: "Hosting Form",
    currentPage: "host-home",
    editing: false
  });
};

exports.hostHomeList = (req, res, next) => {
  // updated controller according to db promise
  Home.fetchAll().then(([registeredHomes,fields])=>{
    res.render("./host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Home List",
      currentPage: "hostHomeList",
    });
  })
};


exports.postAddHome = (req, res, next) => {
  const {houseName,location,price,rating,photo,description} = req.body;
  const home = new Home(houseName,location,price,rating,photo,description);
  home.save();
  res.redirect('/host/host-home-list');
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";
  Home.findById(homeId).then((homes) => {
    const home = homes[0];
  if (!home) {
      return res.redirect("/host/host-home-list");
    }
    res.render("./host/edit-home", {
      pageTitle: "Edit Your Home",
      currentPage: "host-home",
      editing: editing,
      home: home,
    });  
})    
};

exports.postEditHome = (req, res,next) => {
  const {id,houseName,location,price,rating,photo,description} = req.body;
  const home = new Home(houseName,location,price,rating,photo,description,id);
  home.save();
  res.redirect('/host/host-home-list');
};

exports.postDeleteHome = (req,res,next)=>{
  const homeId = req.params.homeId;
  Home.deleteById(homeId).then(()=>{
    res.redirect("/host/host-home-list");
  }).catch(error=>{
      console.log("Error Occured while deleting Home",error);
    })
};