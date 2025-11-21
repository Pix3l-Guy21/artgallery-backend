import sequelize from "../config/db.js";
import artist from "./artist.js";
import user from "./user.js";
import artwork from "./artwork.js";
import artworkTag from "./artworkTag.js";
import collection from "./collection.js";
import collectionArtwork from "./collectionArtwork.js";
import comment from "./comment.js";
import follow from "./follow.js";
import like from "./like.js";
import tag from "./tag.js";

const models = {
    User: user(sequelize),
    Artist: artist(sequelize),
    Artwork: artwork(sequelize),
    ArtworkTag: artworkTag(sequelize),
    Collection: collection(sequelize),
    CollectionArtwork: collectionArtwork(sequelize),
    Comment: comment(sequelize),
    Follow: follow(sequelize),
    Like: like(sequelize),
    Tag: tag(sequelize)
}

Object.values(models).forEach((model) => {
    if(model.associate) {
        model.associate(models);
    }
});

export {sequelize}
export default models;