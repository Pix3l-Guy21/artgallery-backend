import { Sequelize } from "sequelize";
import dbConfig from './database.js';

const env = process.env.NODE_ENV || 'development';
const dbConf = dbConfig[env];

export const sequelize = new Sequelize(
    dbConf.database,
    dbConf.username,
    dbConf.password,
    {
        host: dbConf.host,
        port: dbConf.port,
        dialect: dbConf.dialect,
        logging: dbConf.logging
    }
);
export default sequelize;