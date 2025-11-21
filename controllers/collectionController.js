import models from "../models/index.js";

const {Collection, User} = models;

export const addCollection = async (req, res) => {
    try {
        const {id: userId} = req.params;
        const {name, description, is_public} = req.body;
        const user = await User.findByPk(userId);
        if(!user) {
            return res.status(404).json({message: "User not found"})
        }

        const createdCollection = await Collection.create({user_id: userId, name, description, is_public});
        res.status(201).json(createdCollection);
    } catch (error) {
        res.status(400).json({
            message: "Failed to create Collection",
            error: error.message
        })
    }
}

export const getAllCollection = async (req, res) => {
    try {
        const {id: userId} = req.params;
        const user = await User.findByPk(userId);
        if(!user) {
            return res.status(404).json({message: "User not found"})
        }

        const collection = await Collection.findAll({
            where: {user_id: userId}
        });
        res.status(200).json(collection);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch collection",
            error: error.message
        });
    }
}

export const getCollectionById = async (req, res) => {
    try {
        const id = req.params.id;
        
        const collection = await Collection.findByPk(id);
        if(!collection) {
            return res.send({
                message: "Collection not found"
            });
        }
        res.status(200).json(collection); 
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch Collection",
            error: error.message
        });
    }
}

export const updateCollection = async (req, res) => {
    try {
        const {name, description, is_public} = req.body;
        const id = req.params.id;
        
        const collection = await Collection.findByPk(id);
        if (!collection) {
            return res.send({
                message: "Collection not found"
            });
        }
        await collection.update({name, description, is_public});
        res.json(collection);
    } catch (error) {
        res.status(400).json({
            message: "Failed to update Collection",
            error: error.message
        })
    }
}

export const deleteCollection = async (req, res) => {
    try {
        const id = req.params.id;
        const collection = await Collection.findByPk(id);
        if (!collection) {
            return res.send({
                message: "Collection not found"
            });
        }
        await collection.destroy();
        res.status(200).json({message: "Collection deleted successfully"});
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete collection",
            error: error.message
        })
    }
}