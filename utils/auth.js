import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
    const accessToken = req.headers.authorization?.split(" ")[1];
    if (!accessToken) {
        return res.status(401).json({
            message: "Unauthorized access"
        })
    }
    try {
        const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Unauthorized access"
        });
    }
}

export function requireRole(roles) {
    return function(req, res, next) {
        const accessToken = req.headers.authorization?.split(" ")[1];
        if (!accessToken) {
            return res.status(401).json({
                message: "Unauthorized access"
            })
        }
        try {
            const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
            const roleExists = roles.includes(decoded.role);
            if (!roleExists) {
                return res.status(403).json({
                    message: "Forbidden"
                })
            }
            req.user = decoded;
            next()
        } catch (error) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }
    }
}