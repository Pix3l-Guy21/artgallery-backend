import { DataTypes } from "sequelize";

export default function (sequelize) {
    const Collection = sequelize.define("collections", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: true
        },
        is_public: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        }
    });

    Collection.associate = (models) => {
        Collection.belongsTo(models.User, {foreignKey: 'user_id', as: 'user'});
        Collection.hasMany(models.CollectionArtwork, {foreignKey: 'collection_id', as: 'collection_artwork'});
    };
    return Collection;
}