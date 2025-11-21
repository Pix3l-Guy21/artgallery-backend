import express from "express";
import sequelize from "./config/db.js";
import cors from "cors";
import redis from "./config/redis.js";
import userRoutes from "./routes/userRoutes.js";
import artistRoutes from "./routes/artistRoutes.js";
import collectionRoutes from "./routes/collectionRoutes.js";
import artworkRoutes from "./routes/artworkRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import tagRoutes from "./routes/tagRoutes.js";
import followRoutes from "./routes/followRoutes.js";
import likeRoutes from "./routes/likeRoutes.js";
import collectionArtworkRoutes from "./routes/collectionArtworkRoutes.js";
import artworkTagRoutes from "./routes/artworkTagRoutes.js";
import cookieParser from "cookie-parser";


const app = express();
app.use(cookieParser());
const port = 3000; 

const allowedOrigins = ['http://localhost:5173']; 

const corsOptions = {
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], 
    credentials: true, 
};

app.use(cors(corsOptions));
app.use(express.json());

try {
    await sequelize.authenticate();
    console.log("Database Connected");

    await sequelize.sync({alter: true});
    console.log("Database Synced");
} catch (error) {
    console.log("Connection error: ", error);
}

app.get('/', (req, res) => {
    res.send('Hello World from Express!');
});

app.use('/', userRoutes);
app.use('/', artistRoutes);
app.use('/', artworkRoutes);
app.use("/", followRoutes);
app.use("/", tagRoutes);
app.use("/", collectionRoutes);
app.use("/", artworkTagRoutes);
app.use("/", collectionArtworkRoutes);
app.use("/", commentRoutes);
app.use("/", likeRoutes);

app.post('/api/cache/delete', (req, res) => {
    try {
        const key = req.body.key
        redis.del(key)
        res.send({
            success: true
        })

    } catch (error) {
        res.status(500).send({
            message: "Failed to delete cache",
            error: error.message
        })

    }
})

app.listen(port, () => {
    console.log(`Express app listening at http://localhost:${port}`);
});