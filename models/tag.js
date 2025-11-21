import { DataTypes } from "sequelize";

export default function (sequelize) {
    const Tag = sequelize.define("tags", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    });

    Tag.associate = (models) => {
        Tag.hasMany(models.ArtworkTag, {foreignKey: 'tag_id', as: 'artwork_tags'});
    };
    return Tag;
}