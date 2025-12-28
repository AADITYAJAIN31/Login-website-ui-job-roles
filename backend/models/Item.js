const mongoose = require('mongoose');

const modelSchema = new mongoose.Schema({
  jobsrole: { type: String, required: true },
  description: { type: String, required: true },
  location:{type:String,required: true},
  salary:{type:String,required: true},
  jobtype:{type:String,required:true},
  createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', 
        required: true
    }
},{timestamps:true});

module.exports = mongoose.model('Item', modelSchema);
