const express=require('express');
const router=express.Router();
const authController=require('../controllers/auth.controller');
const acccontroller=require('../controllers/acc.controller')


router.post('/register',authController.userRegister)
router.post('/login',authController.userLogin)
router.post('/logout',authController.userLogoutController)


















module.exports=router;