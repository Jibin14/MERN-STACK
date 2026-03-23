const express = require('express');
const { userRegistration,userLogin, getAllusers, updateUserStatus } = require('../controllers/userControll');
const { userAuthorize, userAuthentication } = require('../middleware/authentication');
const router = express.Router();

function routerMiddleware(req,res,next) {
    next()
    
}
router.route('/register').post(userRegistration);
router.route('/login').post(routerMiddleware,userLogin);
router.route('/users').get(userAuthentication,userAuthorize("admin","seller"),getAllusers);
router.route('/updated/:userId').patch(userAuthentication,userAuthorize("admin"),updateUserStatus);
module.exports = router;