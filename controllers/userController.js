import { where } from "sequelize";
import models from "../models/index.js";
import argon from "argon2";
import jwt from "jsonwebtoken";

const {User, Artist} = models;

const generateToken = ({user_id, role="", email, expire_in, type}) => {
    return jwt.sign({ user_id, email, role }, type==="access" ? process.env.JWT_SECRET : process.env.JWT_SECRET_REFRESH, {expiresIn: expire_in});
}


export const registerUser = async (req, res) => {
    try {
        const {first_name, last_name, username, date_of_birth, bio, email, password, website_url, social_media_links} = req.body;
        const role = req.body.role === 'ADMIN' ? 'ADMIN' : 'CUSTOMER';
        const hashedPassword = await argon.hash(password);
        const registeredUser = await User.create({first_name, last_name, username, date_of_birth, email, password: hashedPassword, bio, website_url, social_media_links, role});
        // const plainUser = registeredUser.get({plain: true});
        const {password: pwd, artist_id: aid, ...withoutSenitiveData} = registeredUser.toJSON(); 
        res.status(201).json(withoutSenitiveData);
    } catch (error) {
        res.status(400).json({
            message: "Failed to Register User",
            error: error.message
        })
    }
}

export const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;
        console.log("Login attempt for email:", email);
        const user = await User.findOne({where: {email}});
        if(!user) {
            return res.status(401).json({
                message: "Invalid credential"
            });
        }
        const isVerified = await argon.verify(user.password, password);
        if(!isVerified){
            return res.status(401).json({
                message: "Invalid credential"
            })
        }
        const accessToken = generateToken({user_id: user.id, role: user.role, email: user.email, expire_in: "1h", type: "access"});
        const refreshToken = generateToken({user_id: user.id, role: user.role, email: user.email, expire_in: "1d", type: "refresh"});

        res.cookie('jwt', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', 
            sameSite: 'Lax', 
            maxAge: 24 * 60 * 60 * 1000,
        });

        const {password: pwd, id: user_id, date_of_birth: dob, website_url: weburl, social_media_links: sociallinks, ...rest} = user.toJSON();
        res.status(200).json({
            message: "Login successful",
            user: {user_id, ...rest},
            access_token: accessToken
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to Login",
            error: error.message
        });
    }
}

export const tokenRefresh = async (req, res) => {
    try {
        // const refreshToken = req.headers.authorization.split(" ")[1];
        const refreshToken = req.cookies.jwt;
        if(!refreshToken) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }
        const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET_REFRESH);
        const accessToken = generateToken({user_id: decoded.user_id, role: decoded.role, email: decoded.email, expire_in: "1h", type: "access"})
        const refreshTokenNew = generateToken({user_id: decoded.user_id, role: decoded.role, email: decoded.email, expire_in: "1h", type: "refresh"})
        res.cookie('jwt', refreshTokenNew, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Lax',
            maxAge: 24 * 60 * 60 * 1000, // 1 day expiration
        });
        const user = await User.findByPk(decoded.user_id, {
            attributes: { exclude: ['password', 'artist_id'] }
        });
        
        // Send the new access token and user data to Pinia
        res.status(200).json({
            message: "Token refresh successful",
            user: user,
            access_token: accessToken,
        })
    } catch (error) {
        res.clearCookie('jwt', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'Lax' });
        
        res.status(401).json({ 
            message: "Failed to refresh token: Invalid or expired refresh token",
            error: error.message
        });
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch Users",
            error: error.message
        });
    }
} 

export const getUserById = async (req, res) => {
    console.log(`Profile fetch attempt for User ID: ${req.params.id}`);
    try {
        const id = req.params.id;
        const authenticatedUser = req.user;

        if (authenticatedUser.role !== 'ADMIN' && String(authenticatedUser.user_id) !== id) {
            return res.status(403).json({
                message: "Forbidden: You do not have permission to view this user's profile."
            });
        }

        const user = await User.findByPk(id, {
            attributes: { exclude: ['password', 'refresh_token', 'created_at', 'updated_at', 'role'] } 
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        return res.json(user.toJSON());
    } catch (error) {
        console.error("Error fetching user by ID:", error);
        return res.status(500).json({ 
            message: "Failed to fetch user profile",
            error: error.message
        });
    }
}

export const getUserByArtistId = async (req, res) => {
    try {
        const artistId = req.params.id;
        
        const user = await User.findOne({
            where: { artist_id: artistId },
            attributes: { exclude: ['password'] }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found for the given artist ID"
            });
        }
        
        res.status(200).json(user);

    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch User by Artist ID",
            error: error.message
        });
    }
};

export const updateUserToArtist = async (req, res) => {
    try {
        const id = req.params.id;
        const {style, speciality} = req.body;
        const authenticatedUser = req.user;

        if (authenticatedUser.role !== 'ADMIN' && String(authenticatedUser.user_id) !== id) {
            return res.status(403).json({
                message: `Forbidden: You do not have permission to edit this user's profile., ${authenticatedUser.user_id}`
            });
        }

        const user = await User.findByPk(id);
        if (!user) {
            return res.send({
                message: "User not found"
            });
        }

        if (user.artist_id) {
            return res.status(400).json({ message: "User is already registered as an artist" });
        }
        const newArtist = await Artist.create({ user_id: id, style, speciality});
        await user.update({ artist_id: newArtist.id });
        const updatedUser = await User.findByPk(id, {
             attributes: { exclude: ['password', 'refresh_token'] } 
        });
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(400).json({
            message: "Failed to update User Status",
            error: error.message
        })
    }
}

export const updateUser = async (req, res) => {
    try {
        const {first_name, last_name, username, date_of_birth, email, bio, website_url, social_media_links} = req.body;
        const id = req.params.id;
        const authenticatedUser = req.user;

        if (authenticatedUser.role !== 'ADMIN' && authenticatedUser.user_id !== id) {
            return res.status(403).json({
                message: "Forbidden: You do not have permission to edit this user's profile."
            });
        }

        const user = await User.findByPk(id);
        if (!user) {
            return res.send({
                message: "User not found"
            });
        }
        await user.update({first_name, last_name, username, date_of_birth, email, bio, website_url, social_media_links});
        res.json(user);
    } catch (error) {
        res.status(400).json({
            message: "Failed to update User",
            error: error.message
        })
    }
}

export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findByPk(id);
        await user.destroy();
        res.json(user);
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete User",
            error: error.message
        })
    }
}