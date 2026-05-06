const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

const MovieRoutes = require('./routes/movie.routes');
MovieRoutes(app);

env.config();


app.get("/home", (req, res) =>{
    return res.json({
        success: true
    });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, async() => {
    console.log(`Server runnning on port ${PORT}  !!`);
    try{
       await mongoose.connect(process.env.DB_URL);
       console.log("connected mongo successfully")
    } catch (err){
        console.log("not able to connect mongo", err);
    }

    
});