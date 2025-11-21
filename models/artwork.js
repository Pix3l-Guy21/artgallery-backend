import { DataTypes } from "sequelize";


export default function (sequelize) {
    const Artwork = sequelize.define("artworks", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        artist_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        medium: {
            type: DataTypes.STRING,
            allowNull: false
        },
        image_url: {
            type: DataTypes.STRING,
            allowNull: false
        },
        created_in: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });

    Artwork.associate = (models) => {
        Artwork.belongsTo(models.Artist, {foreignKey: 'artist_id', as: 'artist'});
        Artwork.hasMany(models.ArtworkTag, {foreignKey: 'artwork_id', as: 'artwork_tags'});
        Artwork.hasMany(models.Like, {foreignKey: 'artwork_id', as: 'likes'});
        Artwork.hasMany(models.Comment, {foreignKey: 'artwork_id', as: 'comments'});
        Artwork.hasMany(models.CollectionArtwork, {foreignKey: 'artwork_id', as: 'collection_artwork'});
    };
    return Artwork;
}