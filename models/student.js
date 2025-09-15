const mongoose = require('mongoose');

const students = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    address: {
        type: Array,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    age:{
        type:Number,
        required:true
    },
    phone:{
        type:String,
        default:null
    },
    status : {
        type : Boolean,
        default : false
    },
    trainings: [   
    {
      title: {
        type: String, required: true },
      status: {
        type: String, enum: ['completed', 'in-progress'], default: 'in-progress' },
      enrolledAt: {
        type: Date, default: Date.now }
    }]
}, {
    timestamps: true
});

const studentData = mongoose.model('students', students);
module.exports = { studentData }