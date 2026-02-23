const express=require('express');
const app=express();
const router=require('./routes/auth.routes');
const cookieParser = require("cookie-parser");
const accRouter=require('./routes/acc.routes')
const transactionRouter=require('./routes/tranasaction.routes')


app.use(express.json());
app.use(cookieParser());  
app.use('/api/auth',router)

app.use('/api/acc',accRouter)
app.use('/api/transaction',transactionRouter)




module.exports=app;