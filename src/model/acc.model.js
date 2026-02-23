const mongoose=require('mongoose');
const {Ledger}=require('./ledger/ledger.model');

const accSchema=new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        index:true
    },
    status:{
         enum:["active","inactive","closed"],
        type:String,
        default:"active"
    },
    currency:{
        type:String,
        required:true,
        default:"INR"
    },

},{timestamps:true})

accSchema.index({user:1,status:1})


// In your acc.model.js


accSchema.methods.getBalance = async function () {
  const result = await Ledger.aggregate([
    { $match: { account: this._id } }, // match the correct field in Ledger
    {
      $group: {
        _id: null,
        totalDebit: {
          $sum: {
            $cond: [{ $eq: ["$type", "debit"] }, "$amount", 0]
          }
        },
        totalCredit: {
          $sum: {
            $cond: [{ $eq: ["$type", "credit"] }, "$amount", 0]
          }
        }
      }
    },
    {
      $project: {
        _id: 0,
        balance: { $subtract: ["$totalCredit", "$totalDebit"] }
      }
    }
  ]);

  // if no ledger entries yet, return 0
  if (!result || result.length === 0) return 0;

  return result[0].balance;
};



const Acc=mongoose.model("Acc",accSchema)
module.exports={Acc}





