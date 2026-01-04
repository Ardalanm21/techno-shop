const mongoose = require("mongoose")
require('./Product')

const schema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    body:{
        type:String,
        required:true
    },
    score:{
        type:Number,
        default:5
    },
    date:{
        type:Date,
        default:() => Date.now()
    },
    isAccept:{
        type:Boolean,
        default:false
    },

    // one to one -> رابطه یک به یک یعنی هر کامنت برا یک محصول هست
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product'
    }
})

const model = mongoose.models?.Comment || mongoose.model("Comment", schema)
export default model