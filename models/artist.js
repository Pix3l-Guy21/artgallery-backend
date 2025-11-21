import { DataTypes } from "sequelize";

export default function (sequelize) {
    const Artist = sequelize.define("artists", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        style: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        speciality: {
            type: DataTypes.STRING,
            allowNull: true
        }
    });
    Artist.associate = (models) => {
        Artist.hasOne(models.User);
    }
    return Artist;
}