const express = require('express');
const path = require('path');
require('dotenv').config()
const cors = require('cors');
const mongoose = require('mongoose');
const { connectDB } = require('./config/connDB');
const authRouter = require('./router/authRouter');
const studentRouter = require('./router/studentRouter')
const app = express();
app.use(express.json());
app.use(cors());

connectDB();




app.use('/auth', authRouter)
app.use('/student',studentRouter)




mongoose.connection.once('connected', () => {
    console.log('Connected to MongoDB');
    app.listen(process.env.PORT, () => {
        console.log('Server started run on port 3000');
    });
});

mongoose.connection.on('error', err => {
    console.log(err);
});