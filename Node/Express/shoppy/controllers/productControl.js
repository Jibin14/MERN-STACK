const product = require("../models/Products");

exports.productRegistration = async (req, res) => {   //exports used to export the userRegister or any functions. it is a module.

    const { productName, productId, productPrice, productPhoto, productDecription } = req.body;
    if (!productName || !productId || !productPrice || !productPhoto || !productDecription) {
        return res.status(400).json({
            success: false,
            message: "pls fill the all fields properly",
        })
    }

    try {
        const user = await product.create(req.body);
        res.status(201).json({
            success: true,
            message: "product registration success",
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
}
exports.getAllproducts = async (req, res) => {
    try {
        const products = await product.find();
        if (!products) {
            return res.status(404).json({
                success: false,
                message: "product not found",
            });
        }
        res.status(200).json({
            success: true,
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

}
exports.updatedProduct = async (req, res) => {
    try {
        const { productId } = req.params;
        // console.log("product id ------>",productId);
        const products = req.body;
        const updateProduct = await product.findByIdAndUpdate(productId, products, {
            runValidators: true,
            new: true

        });
        console.log("udate pro--->".updateProduct);
        res.status(200).json({
            success: true,
            product: updateProduct,
            message: "product updated sucessfully "
        });

    } catch (error) {
        res.status(401).json({
            success: false,
            message: error.message,
        });
    }
}