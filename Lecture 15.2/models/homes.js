const db = require("../utils/databaseUtil");

module.exports = class Home {
  constructor(houseName, location, price, rating, photo) {
    // this.id = Date.now(); //unique id

    this.houseName = houseName;
    this.location = location;
    this.price = price;
    this.rating = rating;
    this.photo = photo;
  }
  save() {}

  static fetchAll() {
    return db.execute("SELECT * FROM homes");
  }
  static findById(homeId) {}

  static deleteById(homeId) {}
};
