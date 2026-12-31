1. add description fields in home change constructor and usage: i. add description and id in contructor of homes.js (models)
2. add description field everywhere we are saveing home like :  
i. update edit-home.ejs= add description field : <textarea>
ii. update in hostController postEditHome = add description field when fetching from req.body
3. update save() method in homes.js according to database (db.execute())
