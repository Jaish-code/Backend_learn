// local Module
const {hostRouter} = require("./routes/hostRouter");
const storeRouter = require("./routes/storeRouter");

// External Module
const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.set('views','views');

app.use('/',storeRouter);
app.use('/host',hostRouter);



const PORT = 3001;
app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`);
})