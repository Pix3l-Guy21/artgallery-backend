import { DataTypes } from "sequelize";

export default function (sequelize) {
    const Follow = sequelize.define("follows", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        follower_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        followed_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        followed_type: {
            type: DataTypes.ENUM('viewer', 'artist'),
            allowNull: false
        },
    }, {
        timestamps: true
    });

    Follow.associate = (models) => {
        Follow.belongsTo(models.User, {foreignKey: 'follower_id', as: 'follower'});
        Follow.belongsTo(models.User, {foreignKey: 'followed_id', as: 'followed'});
    };
    return Follow;
}