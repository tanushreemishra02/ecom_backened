const express=require('express');
const dotenv=require('dotenv').config();
const cors=require('cors');
let connection = require ('./config/db');
const limiter=require('./middleware/rate_limit');
const productRoutes = require('./routes/product_routes');
const authRoutes = require('./routes/auth_routes');
const app=express();
const port=process.env.PORT;

//ratelimit
//middleware
app.use(express.json())
app.use(cors())
app.use(limiter)

//routes
app.use('/products',productRoutes)
app.use('/auth',authRoutes)

//CRUD OPERATION ON PRODUCTS
//registration
//login

app.listen(port,()=>{
    console.log(`the server is running on port  ${port}`)
    connection();
})


 