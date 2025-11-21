const mongoose = require('mongoose')
const properySchema = new mongoose.Schema({
    Pname:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true,
    
    },
      contact:{
        type:String,
        required:true,
       
    },
      type:{
        type:String,
        enum:["sale","rent"],
    default:"rent"
    },
        price:{
        type:String,
        required:true,
       
    },
         address:{
        type:String,
        required:true,
       
    },
         city:{
        type:String,
        required:true,
       
    },
         state:{
        type:String,
        required:true,
       
    
    },

     category: {        
        type: String,
        required: true,
        enum: [
            "Apartment",
            "Independent House",
            "Villa",
            "Studio",
            "Office Space",
            "Hostel / PG",
            "Retail Shop",
            
        ]
    },
         area:{
        type:Number,
        required:true,
       
    },
        furnished:{
       type:String,
        enum:["Yes","No","Semi"],
    default:"Yes"
       
    },
    images:{
        type:[String],
        required:true
    },
    status:{
        type:String,
        default:'pending'
        
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    owner: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'user',
 
},
activity:{
    type:String,
      enum:["active","inactive"],
    default:"active"
},
Views:{
     type:Number,
    default : 0
}

})
const property = mongoose.model("property",properySchema)
module.exports = property