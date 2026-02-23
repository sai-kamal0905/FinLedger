const mogoose=require('mongoose');
const transaction=require('../model/transaction.model');
const emailService=require('../service/email.service');
const {Acc}=require('../model/acc.model');
const mongoose=require('mongoose');
const {Ledger}=require('../model/ledger/ledger.model');
const user=require('../model/user.model');

async function createTransaction(req,res){
    const {fromacc,toacc,amount,idempotencyKey}=req.body

    if(!fromacc || !toacc || !amount || !idempotencyKey){
        return res.status(400).json({message:"Missing required fields"})
    }

    const isfromAccountValid=await Acc.findById(fromacc);
    const istoAccountValid=await Acc.findById(toacc);
    if(!isfromAccountValid || !istoAccountValid){
        return res.status(400).json({message:"Invalid account IDs"})
}
    const existingTransaction=await transaction.findOne({idempotencyKey:idempotencyKey})
    if(existingTransaction){
        if(existingTransaction.status==="completed"){
            return res.status(200).json({message:"Transaction already processed",transaction:existingTransaction})

        }
        if(existingTransaction.status==="pending"){
            return res.status(200).json({message:"Transaction is pending",transaction:existingTransaction})
        }
        if(existingTransaction.status==="failed"){
            return res.status(500).json({message:"Transaction already failed",transaction:existingTransaction})
        }
        if(existingTransaction.status==="reversed"){
            return res.status(500).json({message:"Transaction already reversed",transaction:existingTransaction})
        }

    }

    if(isfromAccountValid.status!=="active" || istoAccountValid.status!=="active"){
        return res.status(400).json({message:" accounts must be active"})
    }

    const balanceCheck=await isfromAccountValid.getBalance();
    if(balanceCheck<amount){
        return res.status(400).json({message:`Insufficient balance, current balance: ${balanceCheck}`})
    }

    const session=await mongoose.startSession();
    session.startTransaction();

     const newTransaction=await transaction.create({
        fromacc:fromacc,
        toacc:toacc,
        amount:amount,
        idempotencyKey:idempotencyKey,
        status:"pending"
    });
    function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

    const debitEntry=await Ledger.create([{account:fromacc,type:"debit",amount:amount,transaction:newTransaction._id}],{session});
    await delay(10 * 1000);
    const creditEntry=await Ledger.create([{account:toacc,type:"credit",amount:amount,transaction:newTransaction._id}],{session});
    newTransaction.status="completed"
    await newTransaction.save({session})

    await session.commitTransaction();
    session.endSession();

    emailService.sendtransactionEmail(req.user.email,req.user.name,amount,istoAccountValid._id)
   res.status(201).json({message:"Transaction successful",transaction:newTransaction})
   
} 
async function createinitialTransaction(req,res){
    const {toacc,amount,idempotencyKey}=req.body;
    if(!toacc || !amount || !idempotencyKey){
        return res.status(400).json({message:"Missing required fields"})
    }
    const touser=await Acc.findById(toacc)
    if(!touser){
        return res.status(400).json({message:"Invalid account ID"})

}   
    const fromaccuser=await Acc.findOne({
        user:req.user._id
    })
    if(!fromaccuser){
        return res.status(400).json({message:"System account not found for user"})
    }
    const session=await mongoose.startSession();
    session.startTransaction();
    const newTransaction = await transaction.create(
  {
    fromacc: fromaccuser._id,
    toacc: toacc,
    amount,
    idempotencyKey,
    status: "pending"
  }
);

const debit=await Ledger.create(
  [
    {
      account: fromaccuser._id,
      type: "debit",
      amount:amount,
      transaction: newTransaction._id
    }],{session})
    
   const credit=await Ledger.create([{
      account: toacc,
      type: "credit",
      amount,
      transaction: newTransaction._id
    }],
  { session }
);
   

    newTransaction.status="completed"
    await newTransaction.save({session})
    await session.commitTransaction();
    session.endSession();
    return res.status(201).json({message:"Initial transaction successful",transaction:newTransaction})
}

module.exports={createTransaction,createinitialTransaction}






