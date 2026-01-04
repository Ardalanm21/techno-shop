const mongoose = require("mongoose");
require("./Product")

const schema = new mongoose.Schema({
  code:{
    type:String,
    required:true
  },
  maxUse:{
    type:Number,
    required:true
  },
  percent:{
    type:Number,
    required:true
  },
  usedOnes:{
    type:Number,
    default:0
  },
  product:{
    type:mongoose.Types.ObjectId,
    ref:"Product",
    required:false
  }
});

const model = mongoose.models.Discount || mongoose.model("Discount", schema);
export default model;