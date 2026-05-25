const bcrypt = require("bcrypt");
const generateToken = require("../middlewares/token");
const logger = require("../utils/logger");

const signup = async (req, res, next) => {
    try {
        const usersCollection = req.connection.collection("users");
        const {email, password} = req.body;
        if (!email || !password) {
            logger.warn("Signup failed - Missing fields", { email });
            return res.status(400).json({
                success: false,
                message: "All fields required"
            });
        }

        const existingUser = await usersCollection.findOne({
                email
            });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await usersCollection.insertOne({
                email,
                password: hashedPassword,
                role: "user",
                isDeleted: false
            });

        const token = generateToken(result.insertedId);

        res.status(201).json({
            success: true,
            message: "Signup Successful",
            token
        });

    } catch (err) {
        logger.error("Signup error", {
            message: err.message
        });
        next(err);
    }
};

const login = async (req, res, next) => {
    try {
        const usersCollection = req.connection.collection("users");
        const {email, password} = req.body;

        if (!email || !password) {
            logger.warn("Login failed - Missing fields", { email });
            return res.status(400).json({
                success: false,
                message: "All fields required"
            });
        }

        const existingUser = await usersCollection.findOne({
                email,
                isDeleted: false
            });

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        const isMatch = await bcrypt.compare(
                password,
                existingUser.password
            );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

        const token = generateToken(existingUser._id);

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token
        });

    } catch (err) {
        logger.error("Login error", {
            message: err.message
        });
        next(err);
    }
};

module.exports = {
    signup,
    login
};