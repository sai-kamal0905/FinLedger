const mongoose=require('mongoose');
const bcrypt=require('bcrypt');


const userSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
         match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Please fill a valid email address'
      ],
        unique:[true,"emai already exists"]

    },
    name:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
        minlength:[6,"Password must be at least 6 characters dlong"],
        select:false

    },
    systemuser:{
        type:Boolean,
        default:false,
        select:false,
        immutable:true
    }




},{timestamps:true}
)

userSchema.pre('save',async function(){
    const user=this;
    if(!user.isModified('password')) return 
    try{
        const salt=await bcrypt.genSalt(10);
        const hash=await bcrypt.hash(user.password,salt);
        user.password=hash;
        return user;
    }catch(err){
        throw err;
    }
})

userSchema.methods.comparePassword=async function(candidatePassword){
      return await bcrypt.compare(candidatePassword,this.password);

}

const User=mongoose.model("User",userSchema)

module.exports=User