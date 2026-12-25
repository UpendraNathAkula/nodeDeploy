const mongoose=require('mongoose');

const mongoSchema = new mongoose.Schema({empName:{type:String,required:true},
empModule:{type:String,required:true}});

const mongoModule = mongoose.model('Employee',mongoSchema);

module.exports = mongoModule;
