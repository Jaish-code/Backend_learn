const db = require("../utils/databaseUtil");

module.exports = class Home {
  constructor(houseName, location, price, rating, photo, description, id) {
    // this.id = Date.now(); //unique id

    this.houseName = houseName;
    this.location = location;
    this.price = price;
    this.rating = rating;
    this.photo = photo;
    this.description = description;
    this.id = id;
  }
  save() {
    return db.execute(
      "INSERT INTO homes(houseName, location, price, rating, photo, description) VALUES(?,?,?,?,?,?)",
      [this.houseName, this.location, this.price, this.rating, this.photo, this.description]
    );
  }

  static fetchAll() {
    return db.execute("SELECT * FROM homes");
  }
  static findById(homeId) {}

  static deleteById(homeId) {}
};
