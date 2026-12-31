// Core Module
const path = require("path");
const fs = require("fs");

// local Module
const rootDir = require("../utils/path");
const favouritesDataPath = path.join(rootDir,"data","favourites.json");

module.exports = class Favourites{
    static getFavourites(callback){
        fs.readFile(favouritesDataPath, (err,data)=>{
            callback(!err ?  JSON.parse(data) : []);
        })
    }

    static addToFavourites(homeId,callback){
        Favourites.getFavourites((favourites)=>{
            if(favourites.includes(homeId.trim())){
                callback("Home already exists in favourites");
            }
            else{
                // use .trim() because its pushing data like this [" 1 "," 2 "] and in registeredHomes data is like this ["1","2"]
                favourites.push(homeId.trim());
                fs.writeFile(favouritesDataPath, JSON.stringify(favourites),callback);
            }
        });
    }

    static deleteFavourites(homeId,callback){
        Favourites.getFavourites((favourites)=>{
            const updatedFavourites = favourites.filter(fav=> fav !== homeId);
            fs.writeFile(favouritesDataPath, JSON.stringify(updatedFavourites), callback);
        });
    }
}