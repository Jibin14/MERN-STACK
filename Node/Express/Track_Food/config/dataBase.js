const { log } = require('console');
const mongoose = require('mongoose');

const dataBase = ()=>{
    mongoose.connect(process.env.DB_URI).then((data)=>{
        console.log(`data base is connected with ${data.connection.host}`);
        
    }).catch((err)=>{
        console.log(err);
        
    })
}
module.exports = dataBase;