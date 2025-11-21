import models from "../models/index.js";
import { where, fn, col } from "sequelize";

const {Artwork, Artist, User, ArtworkTag, Tag, Like} = models;

export const addArtwork = async (req, res) => {
    try {
        const { user_id } = req.user; 
        const { title, medium, image_url, created_in } = req.body;
        const user = await User.findByPk(user_id); 

        if (!user || !user.artist_id) {
            return res.status(403).json({ message: "Forbidden: Only users registered as artists can add artwork." });
        }
        
        const artistId = user.artist_id; 
        const createdArtwork = await Artwork.create({ artist_id: artistId, title, medium, image_url, created_in });
        res.status(201).json(createdArtwork);
    } catch (error) {
        res.status(400).json({
            message: "Failed to create Artwork",
            error: error.message
        })
    }
}

export const getAllArtworkOfArtist = async (req, res) => {
    try {
        const {id: artistId} = req.params;
        const artist = await Artist.findByPk(artistId);
        if(!artist) {
            return res.status(404).json({message: "Artist not found"})
        }

        const artwork = await Artwork.findAll({
            where: {artist_id: artistId}
        });
        res.status(200).json(artwork);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch Artwork",
            error: error.message
        });
    }
}
export const getAllArtwork = async (req, res) => {
    try {
        const artworks = await Artwork.findAll({
            attributes: {
                include: [
                    [fn('COUNT', col('likes.id')), 'likeCount'],
                ]
            },
            include: [
                {
                    model: Artist,
                    as: 'artist',
                    attributes: ['id'], 
                    required: true, 
                    include: [{
                        model: User,
                        as: 'user',
                        attributes: ['id', 'first_name', 'last_name', 'username'],
                    }]
                },
                {
                    model: ArtworkTag,
                    as: 'artwork_tags',
                    attributes: [], 
                    include: [{
                        model: Tag,
                        as: 'tag',
                        attributes: ['name'], 
                    }]
                },
                {
                    model: Like,
                    as: 'likes',
                    attributes: [], 
                    required: false, 
                }
            ],
            group: [
                'artworks.id',
                'artist.id', 
                'artist->user.id', 
                'artwork_tags.id', 
                'artwork_tags->tag.id'
            ],
            order: [['createdAt', 'DESC']] 
        });

        const formattedArtworks = artworks.map(artwork => {
            const plainArtwork = artwork.toJSON();

            plainArtwork.tags = (plainArtwork.artwork_tags || []).map(at => at.tag.name);
            delete plainArtwork.artwork_tags;

            if (plainArtwork.artist && plainArtwork.artist.user) {
                plainArtwork.artist_id = plainArtwork.artist.id;
                plainArtwork.artist_user_id = plainArtwork.artist.user.id;
                plainArtwork.artist_name = plainArtwork.artist.user.first_name && plainArtwork.artist.user.last_name 
                                         ? `${plainArtwork.artist.user.first_name} ${plainArtwork.artist.user.last_name}`
                                         : plainArtwork.artist.user.username;
            }
            delete plainArtwork.artist;
            delete plainArtwork.likes;

            plainArtwork.likeCount = parseInt(plainArtwork.likeCount, 10) || 0;

            return plainArtwork;
        });

        res.status(200).json(formattedArtworks);
    } catch (error) {
        console.error("Failed to fetch Artworks:", error);
        res.status(500).json({
            message: "Failed to fetch Artworks dynamically",
            error: error.message
        });
    }
}

export const getArtworkById = async (req, res) => {
    try {
        const id = req.params.id;
        
        const artwork = await Artwork.findByPk(id);
        if(!artwork) {
            return res.send({
                message: "artwork not found"
            });
        }
        res.status(200).json(artwork); 
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch Artwork",
            error: error.message
        });
    }
}

export const updateArtwork = async (req, res) => {
    try {
        const {title, medium, image_url, created_in} = req.body;
        const id = req.params.id;
        
        const artwork = await Artwork.findByPk(id);
        if (!artwork) {
            return res.send({
                message: "artwork not found"
            });
        }
        await artwork.update({title, medium, image_url, created_in});
        res.json(artwork);
    } catch (error) {
        res.status(400).json({
            message: "Failed to update artwork",
            error: error.message
        })
    }
}

export const deleteArtwork = async (req, res) => {
    try {
        const id = req.params.id;
        const artwork = await Artwork.findByPk(id);
        if (!artwork) {
            return res.send({
                message: "artwork not found"
            });
        }
        await artwork.destroy();
        res.status(200).json({message: "Artwork deleted successfully"});
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete artwork",
            error: error.message
        })
    }
}