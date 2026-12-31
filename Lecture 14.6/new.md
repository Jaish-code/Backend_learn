1. using short hand save method in models
2. adding delete form (button) to host-home-list.ejs
3. creating router in hostRouter for handling /delete-home/:homeId request
4. creating controller in hostController for handling postDeleteHome 
5. creating deleteById method in Homes class in models for deleting home in json file
5. calling that deleteById method in controller postDeleteHome to delete the home when clicked on delete

6. creating button (form) in favourites-list to remove favourites homes from favourites
7. creating route for handling /delete-favourites request
8. creating controller in storeController for handling postDeleteFavourites 
9. creating deleteFavourites method in Favourites class in models for deleting favourites in json file
10. updating deleteByid method in home class where we use Favourites.deleteFavourites method inside it