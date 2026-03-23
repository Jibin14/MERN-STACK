const app = require("./app");
const dataBase = require('./config/dataBase');
const dotenv = require('dotenv');

dotenv.config({path:'./config/config.env'})
dataBase();

app.listen(process.env.PORT,()=>{
    console.log(`server is running on PORT ${process.env.PORT}`);
    
})