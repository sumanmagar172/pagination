import mongoose from "mongoose";

const postSchema = mongoose.Schema({
    postTitle: {
        type: String,
        required: true
    },
    postDiscription: {
        type: String,
        required: true
    }
    
})

const postModel = mongoose.model('post', postSchema);

export default postModel;