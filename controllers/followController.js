import models from "../models/index.js";

const {Follow, User} = models;

export const addFollow = async (req, res) => {
    try {
        const {followed_id} = req.body;
        const follower_id = req.user.user_id;
        const followed = await User.findByPk(followed_id);
        if(!followed) {
            return res.status(404).json({
                message: "user/artist not found"
            });
        }
        const addedFollow = await Follow.create({followed_id, follower_id, followed_type: 'artist'});
        
        res.status(201).json(addedFollow);
    } catch (error) {
        res.status(400).json({
            message: "Failed to follow",
            error: error.message
        })
    }
}

export const getAllFollow = async (req, res) => {
    try {
        const id = req.user.id;
        const user = await User.findByPk(id);
        if(user.role === "ADMIN") {
            const follows = Follow.findAll();
            if(!follows) {
                return res.status(404).json({
                    message: "follows list not found"
                })
            }
            res.status(200).json(follows);
        }
        else {
            res.status(403).json({
                message: "Not Authorized"
            })
        }
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch artwork-tags",
            error: error.message
        })
    }
}

export const getFollowById = async (req, res) => {
    try {
        const id = req.params.id;
        const follow = await Follow.findByPk(id);
        if(!follow) {
            return res.status(404).json({
                message: "follow entry not found"
            })
        }
        res.status(200).json(follow);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch follow entry",
            error: error.message
        })
    }
}


export const deleteFollow = async (req, res) => {
    try {
        const id = req.params.id;
        const follow = await Follow.findByPk(id);
        if(!follow) {
            return res.status(404).json({
                message: "follow entry not found"
            })
        }
        await follow.destroy();
        res.status(200).json({
            message: "follow entry deleted successfully"
        })
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete follow entry",
            error: error.message
        })
    }
}