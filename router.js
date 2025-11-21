const express = require('express') 
const router  = express.Router()
const userController = require('./userController')
const propetryController = require('./propetryController')
const jwtMiddleware = require('./jwtMiddleware')
const multerMiddleware = require('./multerMiddleware')
const reportController = require('./reportController')
const contactController = require('./contactController')
// const wishlistController = require('./wishlistController')
router.post('/register-user' , userController.registerUserController)
router.post('/login-user' , userController.loginUserController)
router.post('/add-property', jwtMiddleware, multerMiddleware.array('images'), propetryController.addPropertyController)
router.get('/getAll-property', jwtMiddleware, propetryController.getAllPropertyController)
router.put('/approve-property/:id', jwtMiddleware, propetryController.approvePropertyController)
router.put('/reject-property/:id', jwtMiddleware, propetryController.rejectPropertyController)
router.get('/get-propertybyId/:id', jwtMiddleware, propetryController.getPropertybyIdController)
router.delete('/delete-property/:id', jwtMiddleware, propetryController.deletePropertyController)
router.put('/edit-property/:id', jwtMiddleware,multerMiddleware.array('images'), propetryController.editPropertyController)
router.put('/edit-profile',jwtMiddleware,multerMiddleware.single('profile'),userController.profileEditController)
router.get('/get-user',jwtMiddleware,userController.getUsersController)
router.put('/change-password', jwtMiddleware, userController.changePasswordController);
router.put('/block-user/:id', jwtMiddleware, userController.blockUserController);
router.put('/unblock-user/:id', jwtMiddleware, userController.unblockUserController);
router.post('/report-property/:id', jwtMiddleware, reportController.reportPropertyController);
router.get('/get-reportproperty', jwtMiddleware, reportController.getAllReportController);
router.get('/get-landingProperty',propetryController.getHomePropertyController)
router.put('/activate-property/:id', jwtMiddleware, propetryController.activatePropertyController)
router.put('/deactivate-property/:id', jwtMiddleware, propetryController.deactivatePropertyController)
// router.put('/wishlist/:id', jwtMiddleware, propetryController.WishlistControler)
router.delete('/delete-report/:id', jwtMiddleware, reportController.deletereportController);
router.put('/views/:id', jwtMiddleware, propetryController.ViewsController)
router.get('/wishlist', jwtMiddleware, userController.getWishlist);
router.post('/add-wishlist/:id', jwtMiddleware, userController.addtoWishlist);
router.delete('/delete-wishlist/:propertyId', jwtMiddleware, userController.removefromWishlist);
router.post('/contact-property/:propertyId', jwtMiddleware, contactController.sendMessageController);
router.get('/contact-property/:propertyId', jwtMiddleware, contactController.getPropertyMessagesController);
router.get('/owner-messages', jwtMiddleware, contactController.getUserMessagesController);
// router.post("/addWishlist/:propertyId", jwtMiddleware, wishlistController.addToWishlist);
// router.delete("removeWishlist/:propertyId", jwtMiddleware, wishlistController.removeFromWishlist);
// router.get("/getWishlist", jwtMiddleware, wishlistController.getWishlist);
module.exports = router