const Home = require('../models/homes');

exports.getAddHome = (req,res)=>{
        res.render('./host/form',{pageTitle:'Hosting Form',currentPage:'form'});
    };

exports.homeAdded = (req,res)=>{
    const home = new Home(req.body.name,req.body.address,req.body.price,req.body.rating,req.body.photo);
    home.save();
    res.render('./host/formSubmitted',{pageTitle:'Form Submitted Successfully',currentPage:'formSubmitted'});
};

exports.hostHomeList = (req,res,next) =>{
    Home.fetchAll((registeredHomes)=>{
    res.render('./host/host-home-list',{registeredHomes:registeredHomes,pageTitle:'Host Home List', currentPage:'hostHomeList'})
    });
}