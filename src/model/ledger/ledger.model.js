const  mogoose=require('mongoose');
const ledgerSchema=new mogoose.Schema({
       

    account:{
        type:mogoose.Schema.Types.ObjectId,
        ref:"Acc",
        required:true,
        index:true,
        immuutable:true
    },
    amount:{
        type:Number,
        required:true,
        index:true,
        immuutable:true
    },
    transaction:{
        type:mogoose.Schema.Types.ObjectId,
        ref:"Transaction",
        required:true,
        index:true,
        immuutable:true
    },
    type:{
        enum:["debit","credit"],
        required:true,
        type:String,
        immuutable:true
    }

})

function preventledgerUpdate(){
    throw new Error("Ledger entries cannot be updated or deleted")
}


ledgerSchema.pre('save', function () {
    if (!this.isNew) {
        throw new Error("Ledger entries cannot be modified");
    }
});
ledgerSchema.pre('updateOne',preventledgerUpdate)
ledgerSchema.pre('deleteOne',preventledgerUpdate)
ledgerSchema.pre('findOneAndUpdate',preventledgerUpdate)
ledgerSchema.pre('findOneAndDelete',preventledgerUpdate)
ledgerSchema.pre('deleteMany',preventledgerUpdate)
const Ledger=mogoose.model("Ledger",ledgerSchema)
module.exports={Ledger}