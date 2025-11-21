import { DataTypes } from "sequelize";

export default function (sequelize) {
    const Comment = sequelize.define("comments", {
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
        artwork_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        remark: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    });

    Comment.associate = (models) => {
        Comment.belongsTo(models.User, {foreignKey: 'user_id', as: 'user'});
        Comment.belongsTo(models.Artwork, {foreignKey: 'artwork_id', as: 'artwork'});
    };
    return Comment;
}