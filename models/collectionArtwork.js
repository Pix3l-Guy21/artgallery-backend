import { DataTypes } from "sequelize";

export default function (sequelize) {
    const CollectionArtwork = sequelize.define("collection_artwork", {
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
        collection_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        timestamps: true
    });

    CollectionArtwork.associate = (models) => {
        CollectionArtwork.belongsTo(models.Artwork, {foreignKey: 'artwork_id', as: 'artwork'});
        CollectionArtwork.belongsTo(models.Collection, {foreignKey: 'collection_id', as: 'collection'});
    };
    return CollectionArtwork;
}