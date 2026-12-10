const express = require('express');
const helmet = require('helmet');
const cors= require('cors')
//Getting Route Configuration 
const userRoutes = require('./Routes/userRoutes');
const foodRoutes = require('./Routes/foodRoutes');
const trackRoutes = require('./Routes/trackRoutes');


//Creating A Server 
const app = express();


//Applying Middlewares and Security for all Routes
app.use(express.json());
app.use(helmet());
app.use(cors());

//Routes  => for faster results and clear 
app.use("/api/users",userRoutes);
app.use("api/tracks",trackRoutes);
app.use("/api/foods",foodRoutes);


module.exports = app;
