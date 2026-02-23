const mongoose=require('mongoose');

const ransactionSchema=new mongoose.Schema({

    fromacc:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Acc",
        required:true,
        index:true
    },
    toacc:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Acc",
        required:true,
        index:true

    },
    status:{
        enum:["pending","completed","failed","reversed"],
        default:"pending",
        type:String


    },
    amount:
    {
        type:Number,
        required:true,
        min:[0.01,"Amount must be at least 0.01"]

    },
    idempotencyKey:{
        type:String,
        required:true,
        index:true,
        unique:true
    }

            
    
}
,{timestamps:true}


)

const Transaction=mongoose.model("Transaction",ransactionSchema)

module.exports=Transaction