const express = require('express');
const app = express();
const cookieParse = require('cookie-parser');

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParse());

app.use((err,req,res,next)=>{
    res.status(500).json({
        success:false,
        message:err.message,

    
    });

})
module.exports = app;
