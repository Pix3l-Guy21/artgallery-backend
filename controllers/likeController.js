import models from "../models/index.js";

const {Like, Artwork} = models;

export const addNewLike = async (req, res) => {
    try {
        if (!req.user || !req.user.user_id) {
            // Assuming your backend setup expects the user to be authenticated to like an artwork.
            return res.status(401).json({
                message: "Unauthorized: You must be logged in to like an artwork."
            });
        }
        
        const {artwork_id} = req.body;
        const user_id = req.user.user_id

        if (!artwork_id) {
            return res.status(400).json({
                message: "Bad Request: 'artwork_id' is required in the request body."
            });
        }

        const existingLike = await Like.findOne({
            where: { user_id, artwork_id }
        });

        if (existingLike) {
            return res.status(200).json(existingLike); 
        }

        const artwork = await Artwork.findByPk(artwork_id);
        if (!artwork){
            return res.status(404).json({
                message: "Artwork not found"
            })
        }
        const addedLike = await Like.create({user_id, artwork_id});

        res.status(201).json(addedLike);
    } catch (error) {
        res.status(400).json({
            message: "Failed to like the artwork",
            error: error.message
        })
    }
}

export const getAllLikes = async (req, res) => {
    try {
        const artwork_id = req.params.id;
        const artwork = await Artwork.findByPk(artwork_id);
        if(!artwork) {
            res.status(404).json({
                message: "Artwork not found"
            })
        }
        const likes = await Like.findAll({
            where: {artwork_id}
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch likes",
            error: error.message
        });
    }
}

export const removeLike = async (req, res) => {
    try {
        const id = req.params.id;
        const authenticatedUser = req.user;

        const like = await Like.findByPk(id);
        if (!like) {
            return res.send({
                message: "Like not found"
            });
        }
        const isOwner = like.user_id === authenticatedUser.user_id;

        if (!isOwner) {
            return res.status(403).json({ message: "Forbidden: You do not have permission to remove this like." });
        }

        await like.destroy();
        res.status(200).json({ message: "Like removed successfully." });
    } catch (error) {
        res.status(400).json({
            message: "Failed to remove Like",
            error: error.message
        });
    }
}