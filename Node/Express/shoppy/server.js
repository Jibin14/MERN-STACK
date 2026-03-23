const app = require("./app");
const databaseConnect = require("./config/databaseConnect");
const dotenv = require("dotenv");

dotenv.config({path:'./config/config.env'})

databaseConnect();

app.listen(process.env.PORT,()=>{
    console.log(`server is running on ${process.env.PORT}`);
    
})