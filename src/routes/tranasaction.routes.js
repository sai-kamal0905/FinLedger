const express=require('express');
const router=express.Router();
const jwtmiddleware=require('../middleware/auth.middleware');
const transactionController=require('../controllers/transsaction.controller')




router.post('/',jwtmiddleware.authMiddleware,transactionController.createTransaction)

router.post('/system/initial',jwtmiddleware.checkSystemUser,transactionController.createinitialTransaction
)

module.exports=router;