import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ""
    },
    details: {
        type: [String],   
        default: []
    },
    price: {
        type: Number,
        required: true,
    },
    stock: {
        type: Number,
        default: 0
    },
    colors: {
        type: [String],  
        default: []
    },
    sizes: {
        type: [String],  
        default: []
    },
    image: {
        type: String,
        required: true,
    }
});

export default mongoose.model("Product", productSchema);
