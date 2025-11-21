import { DataTypes } from "sequelize";

export default function (sequelize) {
    const Like = sequelize.define("likes", {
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
    }, {
        timestamps: true
    });

    Like.associate = (models) => {
        Like.belongsTo(models.User, {foreignKey: 'user_id', as: 'user'});
        Like.belongsTo(models.Artwork, {foreignKey: 'artwork_id', as: 'artwork'});
    };
    return Like;
}