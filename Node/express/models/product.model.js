const mongoose = require('mongoose'):

const productSchema = mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
    price:{
        type:number,
        required:true,
    },
    img:{
        type:String,
        required:true,
    },

},
{
    timestamps: true,
},
);

const products = mongoose.model("product",productSchema);
module.exports= products;