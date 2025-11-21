import models from "../models/index.js";

const {Artwork, User, Comment} = models;

export const addNewComment = async (req, res) => {
    try {
        const {artwork_id, remark} = req.body;
        const user_id = req.user.user_id;

        const artwork = Artwork.findByPk(artwork_id);
        if(!artwork) {
            return res.status(404).json({
                message: "Artwork not found"
            });
        }
        const createdComment = await Comment.create({user_id, artwork_id, remark});
        
        res.status(201).json(createdComment);
    } catch (error) {
        res.status(400).json({
            message: "Failed to create Comment",
            error: error.message
        })
    }
}

export const getAllComments = async (req, res) => {
    try {
        const artwork_id = req.params.artworkId;
        const artwork = await Artwork.findByPk(artwork_id);
        if (!artwork) {
            return res.status(404).json({
                message: "Artwork not found"
            })
        }
        const comments = await Comment.findAll({
            where: {artwork_id},
            include: [{ 
                model: User, 
                as: 'user', 
                attributes: ['username', 'first_name', 'last_name', 'id']
            }], 
            order: [['createdAt', 'DESC']]
        });
            return res.json(comments);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch comments",
            error: error.message
        });
    }
}

export const getCommentById = async (req, res) => {
    try {
        const id = req.params.id;
        
        const comment = await Comment.findByPk(id);
        if(!comment) {
            return res.send({
                message: "Comment not found"
            });
        }
        res.status(200).json(comment); 
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch Comment details",
            error: error.message
        });
    }
}

export const updateComment = async (req, res) => {
    try {
        const {artwork_id, remark} = req.body;
        const id = req.params.id;
        const authenticatedUser = req.user;
        const artwork = await Artwork.findByPk(artwork_id);
        if (!artwork) {
            return res.send({
                message: "artwork not found"
            });
        }
        const comment = await comment.findByPk(id);
        if (!comment) {
            return res.send({
                message: "comment not found"
            });
        }
        if (comment.user_id !== authenticatedUser.user_id) {
            return res.status(403).json({ message: "Forbidden: You do not have permission to edit this comment." });
        }
        await comment.update({artwork_id, remark});
        res.status(200).json({ message: "comment status updated successfully.", comment });
    } catch (error) {
        res.status(400).json({
            message: "Failed to update comment",
            error: error.message
        })
    }
}

export const deleteComment = async (req, res) => {
    try {
        const id = req.params.id;
        const authenticatedUser = req.user;

        const comment = await Comment.findByPk(id);
        if (!comment) {
            return res.send({
                message: "Comment not found"
            });
        }

        const isOwner = comment.user_id === authenticatedUser.user_id;
        const isAdmin = authenticatedUser.role === 'ADMIN';

        if (!isAdmin && !isOwner ) {
            return res.status(403).json({ message: "Forbidden: You do not have permission to delete this comment." });
        }

        await comment.destroy();
        res.status(200).json({ message: "Comment deleteed successfully." });
    } catch (error) {
        res.status(400).json({
            message: "Failed to cancel Comment",
            error: error.message
        });
    }
}