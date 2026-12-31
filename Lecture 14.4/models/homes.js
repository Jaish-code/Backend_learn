// core Module
const path = require("path");
const fs = require("fs");

// local module
const rootDir = require("../utils/path");

// path declaired
const homesDataPath = path.join(rootDir, "data", "homes.json");

module.exports = class Home {
  constructor(houseName, location, price, rating, photo) {
    
    // this.id = Date.now(); //unique id

    this.houseName = houseName;
    this.location = location;
    this.price = price;
    this.rating = rating;
    this.photo = photo;
  }
  save() {
    Home.fetchAll((registeredHomes) => {
      this.id = Date.now().toString();
      registeredHomes.push(this);
      fs.writeFile(homesDataPath, JSON.stringify(registeredHomes), (err) => {
        console.log("File writing concluded", err);
      });
    });
  }

  static fetchAll(callback) {
    fs.readFile(homesDataPath, (err, data) => {
      callback(!err ? JSON.parse(data) : []);
    });
  }
  static findById(homeId,callback){
    this.fetchAll(homes=>{
      const homeFound = homes.find(home=>home.id === homeId);
      callback(homeFound);
    });
  };
 
};
