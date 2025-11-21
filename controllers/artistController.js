import models from "../models/index.js";

const {Artist} = models;

export const addArtist = async (req, res) => {
    try {
        const {style, speciality} = req.body;
        const newArtist = await Artist.create({style, speciality});
        res.status(201).json(newArtist);
    } catch (error) {
        res.status(400).json({
            message: "Failed to add new artist",
            error: error.message
        })
    }
}

export const getAllArtists = async (req, res) => {
    try {
        const artists = await Artist.findAll();
        res.status(200).json(artists);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get all artist",
            error: error.message
        });
    }
}

export const getArtistById = async (req, res) => {
    try {
        const id = req.params.id;
        const artist = await Artist.findByPk(id);
        if (!artist) {
            return res.status(404).json({
                message: "No artist found"
            });
        }
        res.status(200).json(artist);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch artist",
            error: error.message
        });
    }
}

export const updateArtist = async (req, res) => {
    try {
        const {style, speciality} = req.body;
        const id = req.params.id;
        const artist = await Artist.findByPk(id);
        if (!artist) {
            res.status(400).json({
                message: "No artist found"
            });
        }
        const updatedRestaurant = await artist.update({style, speciality});
        res.status(200).json(updatedRestaurant);
    } catch (error) {
        res.status(500).json({
            message: "Failed to edit artist",
            error: error.message
        });
    }
}

export const deleteArtist = async (req, res) => {
    try {
        const id = req.params.id;
        const artist = await Artist.findByPk(id);
        if (!artist) {
            res.status(404).json({
                message: "No artist found"
            });
        }
        await artist.destroy();
        res.status(200).json({message: "Artist deleted successfully"});
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete artist",
            error: error.message
        });
    }
}