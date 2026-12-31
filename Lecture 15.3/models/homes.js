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
    if (this.id) {
      return db.execute(
        "UPDATE homes SET houseName = ?, location = ?, price = ?, rating = ?, photo = ?, description = ? WHERE id = ?",
        [this.houseName,this.location,this.price,this.rating,this.photo,this.description,this.id,]);
    } else {
      return db.execute(
        "INSERT INTO homes(houseName, location, price, rating, photo, description) VALUES(?,?,?,?,?,?)",
        [
          this.houseName,
          this.location,
          this.price,
          this.rating,
          this.photo,
          this.description,
        ],
      );
    }
  }

  static fetchAll() {
    return db.execute("SELECT * FROM homes");
  }
  static findById(homeId) {
    return db.execute("SELECT * FROM homes WHERE id = ?", [homeId]);
  }

  static deleteById(homeId) {
    return db.execute("DELETE FROM homes WHERE id = ?", [homeId]);
  }
};
