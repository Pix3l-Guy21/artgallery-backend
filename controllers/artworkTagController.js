import models from "../models/index.js";

const {Artwork, ArtworkTag, Tag} = models;

export const tagArt = async (req, res) => {
    try {
        const {artwork_id, tag_id} = req.body;

        const artwork = Artwork.findByPk(artwork_id);
        if(!artwork) {
            return res.status(404).json({
                message: "Artwork not found"
            });
        }
        const tag = Tag.findByPk(tag_id);
        if(!tag) {
            return res.status(404).json({
                message: "tag not found"
            })
        }
        const addedArt = await ArtworkTag.create({artwork_id, tag_id});
        
        res.status(201).json(addedArt);
    } catch (error) {
        res.status(400).json({
            message: "Failed to add Artwork to tag",
            error: error.message
        })
    }
}

export const getAllArtworkTag = async (req, res) => {
    try {
        const artworkTags = ArtworkTag.findAll();
        if(!artworkTags) {
            return res.status(404).json({
                message: "artwork-tags not found"
            })
        }
        res.status(200).json(artworkTags);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch artwork-tags",
            error: error.message
        })
    }
}

export const getArtworkTagById = async (req, res) => {
    try {
        const id = req.params.id;
        const artworkTag = await ArtworkTag.findByPk(id);
        if(!artworkTag) {
            return res.status(404).json({
                message: "artwork-tag entry not found"
            })
        }
        res.status(200).json(artworkTag);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch artwork-tag entry",
            error: error.message
        })
    }
}

export const updateArtworkInTag = async (req, res) => {
    try {
        const id = req.params.id;
        const {artwork_id, tag_id} = req.body;
        const artworkTag = await ArtworkTag.findByPk(id);
        if(!artworkTag) {
            return res.status(404).json({
                message: "artwork-tag entry not found"
            })
        }
        await artworkTag.update({artwork_id, tag_id});
        res.status(200).json({ message: "artwork-tag entry updated"})
    } catch (error) {
         res.status(400).json({
            message: "Failed to update artwork-tag entry",
            error: error.message
        })
    }
}

export const deleteArtworkTagEntry = async (req, res) => {
    try {
        const id = req.params.id;
        const artworkTag = await ArtworkTag.findByPk(id);
        if(!artworkTag) {
            return res.status(404).json({
                message: "artwork-tag entry not found"
            })
        }
        await artworkTag.destroy();
        res.status(200).json({
            message: "artwork-tag entry deleted successfully"
        })
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete artwork-tag entry",
            error: error.message
        })
    }
}