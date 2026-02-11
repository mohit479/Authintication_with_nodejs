const mongoose =require('mongoose');

const userSchema =neww mongoose.Schema({
    username :String,
    email:String,
    password:String
})


const userModel = mongoose.model("user",userSchema);

module.exports = userModel;