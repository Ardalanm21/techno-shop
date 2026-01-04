const mongoose = require('mongoose')


const schema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:false
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:"USER"
    },
    refreshToken:String
}) 

const model = mongoose.models.User || mongoose.model('User', schema);

export default model