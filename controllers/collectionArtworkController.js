import models from "../models/index.js";

const {Artwork, CollectionArtwork, Collection} = models;

export const addArtToCollection = async (req, res) => {
    try {
        const {artwork_id, collection_id} = req.body;

        const artwork = Artwork.findByPk(artwork_id);
        if(!artwork) {
            return res.status(404).json({
                message: "Artwork not found"
            });
        }
        const collection = Collection.findByPk(collection_id);
        if(!collection) {
            return res.status(404).json({
                message: "Collection not found"
            })
        }
        const addedArt = await CollectionArtwork.create({artwork_id, collection_id});
        
        res.status(201).json(addedArt);
    } catch (error) {
        res.status(400).json({
            message: "Failed to add Artwork to Collection",
            error: error.message
        })
    }
}

export const getAllCollectionArtwork = async (req, res) => {
    try {
        const collectionArtworks = CollectionArtwork.findAll();
        if(!collectionArtworks) {
            return res.status(404).json({
                message: "collection-artworks not found"
            })
        }
        res.status(200).json(collectionArtworks);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch collection-artworks",
            error: error.message
        })
    }
}

export const getCollectionArtworkById = async (req, res) => {
    try {
        const id = req.params.id;
        const collectionArtwork = await CollectionArtwork.findByPk(id);
        if(!collectionArtwork) {
            return res.status(404).json({
                message: "collection-artwork entry not found"
            })
        }
        res.status(200).json(collectionArtwork);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch collection-artwork entry",
            error: error.message
        })
    }
}

export const updateArtworkInCollection = async (req, res) => {
    try {
        const id = req.params.id;
        const {artwork_id, collection_id} = req.body;
        const collectionArtwork = await CollectionArtwork.findByPk(id);
        if(!collectionArtwork) {
            return res.status(404).json({
                message: "collection-artwork entry not found"
            })
        }
        await collectionArtwork.update({artwork_id, collection_id});
        res.status(200).json({ message: "collection-artwork entry updated"})
    } catch (error) {
         res.status(400).json({
            message: "Failed to update collection-artwork entry",
            error: error.message
        })
    }
}

export const deleteArtworkCollectionEntry = async (req, res) => {
    try {
        const id = req.params.id;
        const collectionArtwork = await CollectionArtwork.findByPk(id);
        if(!collectionArtwork) {
            return res.status(404).json({
                message: "collection-artwork entry not found"
            })
        }
        await collectionArtwork.destroy();
        res.status(200).json({
            message: "collection-artwork entry deleted successfully"
        })
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete collection-artwork entry",
            error: error.message
        })
    }
}