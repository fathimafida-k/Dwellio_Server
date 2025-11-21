const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'property',
    required: true,
  },
  senderId: {              
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
  receiverId: {            
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
  message: {              
    type: String,
    required: true,
  },
    contactInfo: {              
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Contact = mongoose.model('Contact', contactSchema);
module.exports = Contact;
