import models from "../models/index.js";

const {Tag} = models;

export const addTag = async (req, res) => {
    try {
        const {name} = req.body;
        const newTag = await Tag.create({name});
        res.status(201).json(newTag);
    } catch (error) {
        res.status(400).json({
            message: "Failed to add new tag",
            error: error.message
        })
    }
}

export const getAllTags = async (req, res) => {
    try {
        const tags = await Tag.findAll();
        res.status(200).json(tags);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get all tags",
            error: error.message
        });
    }
}

export const getTagById = async (req, res) => {
    try {
        const id = req.params.id;
        const tag = await Tag.findByPk(id);
        if (!tag) {
            return res.status(404).json({
                message: "No tag found"
            });
        }
        res.status(200).json(tag);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch tag",
            error: error.message
        });
    }
}

export const updateTag = async (req, res) => {
    try {
        const {name} = req.body;
        const id = req.params.id;
        const tag = await Tag.findByPk(id);
        if (!tag) {
            res.status(400).json({
                message: "No tag found"
            });
        }
        const updatedTag = await tag.update({name});
        res.status(200).json(updatedTag);
    } catch (error) {
        res.status(500).json({
            message: "Failed to edit tag",
            error: error.message
        });
    }
}

export const deleteTag = async (req, res) => {
    try {
        const id = req.params.id;
        const tag = await Tag.findByPk(id);
        if (!tag) {
            res.status(404).json({
                message: "No tag found"
            });
        }
        await tag.destroy();
        res.status(200).json({message: "Tag deleted successfully"});
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete tag",
            error: error.message
        });
    }
}