const mongoose=require('mongoose');
const {Acc}=require('../model/acc.model');
const redies=require('redis');
const client = redis.createClient(); 
client.connect();


async function createAccount(req,res){


    user=req.user

    const account= await Acc.create({user:user._id})
    res.status(201).json({message:"Account created successfully",account:account})
}


async function getUserAccountsController(req, res) {

    const accounts = await Acc.find({ user: req.user._id });

    res.status(200).json({
        accounts
    })
}


async function getbalance(req, res) {
    const { accountId } = req.params;
     const cached = await redisClient.get(`balance:${accountId}`);
    if (cached) {
    return res.json({ accountId, balance: Number(cached), source: "cache" });
  }
    

    const account = await Acc.findById(accountId)

    console.log("accountId:", accountId);
    console.log(account)

    if (!account) {
        return res.status(404).json({
            message: "Account not found"
        })
    }

    const balance = await account.getBalance();
    await redisClient.setEx(`balance:${accountId}`, 30, balance);

    res.status(200).json({
        accountId: account._id,
        balance: balance
    })
}

module.exports = { createAccount, getbalance,getUserAccountsController };
