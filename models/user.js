import { DataTypes } from "sequelize";

export default function (sequelize) {
    const User = sequelize.define("users", {
       id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        first_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        last_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        date_of_birth: {
            type: DataTypes.DATE,
            allowNull: false
        },
        bio: {
            type: DataTypes.STRING,
            allowNull: true
        },
        artist_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        role: {
            type: DataTypes.STRING,
            defaultValue: "CUSTOMER"
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        website_url: {
            type: DataTypes.STRING,
            allowNull: true
        },
        social_media_links: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            allowNull: true
        },
    }, {
        timestamps: true
    });
    User.associate = (models) => {
        User.belongsTo(models.Artist, {foreignKey: 'artist_id', as: 'artist'});
        User.hasMany(models.Like, {foreignKey: 'user_id', as: 'likes'});
        User.hasMany(models.Comment, {foreignKey: 'user_id', as: 'comments'});
        User.hasMany(models.Follow, {foreignKey: 'follower_id', as: 'followers'});
        User.hasMany(models.Follow, {foreignKey: 'followed_id', as: 'following'});
    }
    return User;
}