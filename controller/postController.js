import postModel from '../models/postModel.js';

export const createPost = async (req, res) => {
    try {
        const posData = new postModel(req.body);

        if(!posData) {
            return res.status(404).json({message: "Post Data NOT found", success: false});
        }
        const saveData = await posData.save();
        res.status(200).json(saveData)
    } catch (error) {
        res.status(500).json({error: error})
    }
}

export const posts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const pageShow = 3;
        const countPost = await postModel.countDocuments();
        const totalPage = Math.ceil(countPost / pageShow);
        
        if(page > totalPage) {
            return res.status(404).json({message: "page not found"})
        }

        const posts = await postModel.find()
        .skip((page - 1)*pageShow)
        .limit(pageShow)
        .exec(); 

        res.status(200).json({posts, totalPage, page})
    } catch (error) {
        res.status(500).json({error: error})
    }
}