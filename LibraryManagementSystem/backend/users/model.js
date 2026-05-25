const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username : { 
        type : String,
        required : true,
        trim : true,
        unique : true
    },
    password : {
        type : String,
        minlength : 6,
        required : true
    },
    isDeleted : {
        type : Boolean,
        default : false
    },
    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref  : "User",
        default : null
    },
    updatedBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref  : "User",
        default : null
    },
    role : {
        type : String,
        default : "user",
        enum : ["user","admin"]
    }
},{timestamps : true})

const Users = mongoose.model("User",userSchema);

module.exports = Users;