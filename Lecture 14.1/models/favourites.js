// core Module
const path = require("path");
const fs = require("fs");

// local module
const rootDir = require("../utils/path");

// path declaired
const favouriteDataPath = path.join(rootDir, "data", "favourites.json");

module.exports = class Favourite {

  static addToFavorite(homeId, callback) {
    Favourite.readFavorite((favorites)=>{
        if(favorites.includes(homeId)){
            favorites.filter(id => id !== homeId);
        }
        else{
            favorites.push(homeId);
            fs.writeFile(favouriteDataPath,JSON.stringify(favorites),callback);
        }
    });
  };

  static readFavorite(callback) {
    fs.readFile(favouriteDataPath,(data,err)=>{
        callback(!err ? JSON.parse(data) : []);
    })
  };


};
