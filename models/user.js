const mongoose = require('mongoose');
const validator = require('validator');

const { Schema } = mongoose;

//Sub-Document
const addressSchema = new Schema({
  pincode: {
    type: Number,
    required: true
  },
  street: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true,
    minlength: [10, "Please enter 10 digits"],
    maxlength: [10, "Please enter 10 digits"]
  }
});

//User-Schema
const userSchema = new Schema({
  firstName: {
    type: String,
    required: true,
    maxlength: 16
  },
  lastName: {
    type: String,
    maxlength: 16
  },
  age: {
    type: Number,
    required: true,
    min: 12,
    max: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: [validator.isEmail, 'Invalid email format']
  },
  address: addressSchema 
});


module.exports = mongoose.model('User', userSchema);
