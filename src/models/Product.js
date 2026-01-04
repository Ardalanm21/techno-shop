const mongoose = require("mongoose");
require("./Comment");

const schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  image:{
    type:String,
    required:true
  },
  price: {
    type: Number,
    required: true,
  },
  shortDescription: {
    type: String,
    required: true,
  },
  fullDescription: {
    type: String,
    required: true,
  },
  details:[
    {
      title: { type: String, required: true },
      value: {
        type: mongoose.Schema.Types.Mixed, // String یا Array
        required: true,
      },
    },
  ],
  
  score: {
    type: Number,
    default: 5,
  },

 comments: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
      },
    ],
    default: [],
  },
});

const model = mongoose.models?.Product || mongoose.model("Product", schema);
export default model;
