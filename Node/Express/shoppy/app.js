const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");


app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParser());
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes')

function samplemiddleware(req,res,next) {
    next()
}
app.use(samplemiddleware);
app.use("/api/v1/user",userRoutes);
app.use("/api/v1",productRoutes);
app.use((err,req,res,next)=>{
     res.status(500).json({
            success: false,
            message: err.message,
        });
});
module.exports = app;