1. in home.js (models) empty all methods (because till now we are doing file handling now we will be using databases)
2. remove the test code from app.js (db.execute())
3. update fetchAll() method it will return a promise
4. update storeController where Home.fetchAll is calling (handle prommise)
5. update all the controllers (host,store) according to db promise (where using Home.fetchAll().then())