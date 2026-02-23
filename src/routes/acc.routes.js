const express=require('express');
const router=express.Router();
const jwtmiddleware=require('../middleware/auth.middleware');
const acccontroller=require('../controllers/acc.controller')


router.post('/',jwtmiddleware.authMiddleware,acccontroller.createAccount)
router.get('/balance/:accountId',jwtmiddleware.authMiddleware,acccontroller.getbalance)
router.get('/info',jwtmiddleware.authMiddleware,acccontroller.getUserAccountsController)
module.exports=router;

