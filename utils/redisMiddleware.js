import redis from '../config/redis.js';

export const redisMiddleware = (duration = 60) => {
    return async (req, res, next) => {
        if (req.method !== 'GET') {
            return next();
        }
        const route = req.originalUrl;
        const key = `cache_${route}`;
        try {
            const cachedData = await redis.get(key);
            if(cachedData) {
                console.log("Returning from cache");
                return res.json(JSON.parse(cachedData));
            }

            const originalData = res.json;

            res.json = async (data) => {
                try {
                    await redis.setex(key, duration, JSON.stringify(data));
                    console.log("Data cached");
                } catch (err) {
                    console.log("Caching failed at setex", err);
                }
                originalData.call(res, data);
            };
            next();
        } catch (error) {
            console.log("Cache error", error);
            next(error);
        }
    }
    
}

export const clearCache = async (key) => {
    return async (req, res, next) => {
        try {
            await redis.del(key)
            console.log("Cache cleared for key:", key);
            next()
        } catch (error) {
            console.log("Redis delete error", error);
            next()
        }
    }
}