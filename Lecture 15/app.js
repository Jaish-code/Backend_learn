// core module
const path = require('path');

// local Module
const hostRouter = require('./routing/hostRouter');
const storeRouter = require('./routing/storeRouter');
const notFound = require('./controller/notFound')
const db = require('./utils/databaseUtil');

db.execute('SELECT * FROM homes').then(([rows,fields])=>{
    console.log("gettng from db: ", rows);
}).catch(error=>{
    console.log("error occurd: ",error);
})

// external Module
const express = require('express');
const app = express();

app.use(express.urlencoded());

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use('/host',hostRouter);
app.use(storeRouter);


app.use(notFound.notFound);

const PORT = 3002;
app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
})