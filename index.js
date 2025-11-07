const express = require('express');
const app = express();
const bodyParser = require('body-parser');
require('dotenv').config();
require('./Models/db');
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter');


const PORT = process.env.PORT || 8080;

//test routes
app.get('/ping',(req,res)=> {
    res.send('PONG');
})

//middlewares
app.use(bodyParser.json());
app.use(cors());

//Routes
app.use('/auth',AuthRouter);
//app.use('/product',AuthRouter);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})
