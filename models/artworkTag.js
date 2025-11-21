import { DataTypes } from "sequelize";

export default function (sequelize) {
    const ArtworkTag = sequelize.define("artwork_tags", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        artwork_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        tag_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });

    ArtworkTag.associate = (models) => {
        ArtworkTag.belongsTo(models.Tag, {foreignKey: 'tag_id', as: 'tag'});
        ArtworkTag.belongsTo(models.Artwork, {foreignKey: 'artwork_id', as: 'artwork'});
        ArtworkTag.hasMany(models.CollectionArtwork, {foreignKey: 'collection_id', as: 'collection_artwork'});
    };
    return ArtworkTag;
}