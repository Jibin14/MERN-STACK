const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName:{
        type:String,
        minlength:[2,"product name should contain min 2"],
        required:[true,"please enter product name"],
        maxlength:[50,"product name should only contain 50"]
    },
      productId:{
        type:Number,
        require:[true,"please enter product id"],
        unique:[true,"this product is already exists"]
    },
    productPrice:{
        type:Number,
        require:[true,"please enter product Price"],
       
    },
    productPhoto:{
        type:String,
        require:[true,"please fill product photo"],
    },
    productDecription:{
        type:String,
        require:[true,"please enter product Decription"],
    },
})
const Product = mongoose.model("Product",productSchema);
module.exports = Product;