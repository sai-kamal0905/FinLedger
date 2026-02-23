const mongoose=require('mongoose');
require('dotenv').config()


mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
})
const db=mongoose.connection;

db.on("error",console.error.bind(console,"MongoDB connection error:"));
db.once("open",function(){
    console.log("Connected to MongoDB");
});

module.exports=db;