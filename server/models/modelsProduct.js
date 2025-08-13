const mongoose = require ('mongoose')
const ProductSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
       
    },
    serving:{
        type:String,
        required:true,
       
    },
    describe:{
        type:String,
       

    },
    img:{
        type:String,
       

    },
    cost:{
        type:String,
        required:true

    },
    long:{
        ////////////////????
        type:String,
        /////////////////???

    },
    audience:{
        type:String,
        
    }
},{
        timestamps:true
    })
module.exports = mongoose.model("Product",ProductSchema)