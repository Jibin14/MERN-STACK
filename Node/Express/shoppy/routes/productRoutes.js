const express = require('express');
const { productRegistration, getAllproducts, updatedProduct } = require('../controllers/productControl');
const { userAuthentication, userAuthorize } = require('../middleware/authentication');
const router = express.Router();

router.route('/product').post(userAuthentication,userAuthorize("admin","seller"),productRegistration);
router.route('/all').get(getAllproducts);
router.route('/edit/:productId').put(updatedProduct);

module.exports = router;