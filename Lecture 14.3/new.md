1. create a favButton partial - which is connected to home-list
IMPORTANT : make sure ki app.js mai app.use(express.urlencoded()); likha hua ho vrrnaa req.body undefined ayegi!!!!
2. create routing for favourites - get request and post request
3. create controller for get and post - getFavourites, postAddToFavourites
4. Created new model for storing favourites homes id in new favourites.json file
IMP: use .trim() because its pushing data like this [" 1 "," 2 "] and in registeredHomes data is like this  ["1","2"]
               
