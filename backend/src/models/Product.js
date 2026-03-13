import mongoose from "mongoose"

const productSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
        },
        slug:{
            type:String,
            unique:true,
        },
        description:{
            type:String,
        },
        price:{
            type:Number,
            required:true,
        },
        era:{
            type:String,
            required:true,
            enum:[
                "debut",
                "fearless",
                "speak-now",
                "red",
                "1989",
                "reputation",
                "lover",
                "folklore",
                "evermore",
                "midnights",
                "ttpd",
                "tloasg"
            ],
        },
        stock:{
            type:Number,
            default:0,
        },
        
        image:{
    type:String,
    required:false,
},
category:{
    type:String,
    required:true,
},
    },
    {timestamps:true}
)

const Product = mongoose.model("Product", productSchema);
export default Product;