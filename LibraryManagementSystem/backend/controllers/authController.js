const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// const {
//     readUsers,
//     writeUsers
// } = require("../utils/fileHandler");
const Users = require("../users/model");
const {Types} = require("mongoose");
const logger = require("../utils/winstonLogger");

async function signup(req, res, next) {
    try {
        console.log(req.body);
        const {username, password} = req.body;
        if (!username || !password) {
            return res.status(400).json({
                message: "Username or password missing"
            });
        }
        console.log(username);

        // const users = await readUsers();
        const existingUser = await Users.findOne({username});

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = {username, password: hashedPassword, role: "user", createdAt: new Date().toISOString()};
        const createdUser = await Users.create(newUser);
        logger.info(createdUser);
        console.log(createdUser);

        // users.push(newUser);
        // await writeUsers(users);
        const token = jwt.sign({id: createdUser._id, username: createdUser.username, role: createdUser.role}, process.env.MY_SECRET_KEY, {expiresIn: "1h"});
        logger.info("Signup successful");
        res.status(201).json({
            message: "Signup successful", token, role: createdUser.role
        });
    }

    catch (err) {
        logger.error(err.message);
        next(err);
    }
}

async function login(req, res, next) {
    try {
        const {username, password} = req.body;
        if (!username || !password) {
            return res.status(400).json({
                message: "Username or password missing"
            });
        }

        // const users = await readUsers();
        const existingUser = await Users.findOne({username});

        if (!existingUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Wrong password"
            });
        }

        const token = jwt.sign({id: existingUser._id, username: existingUser.username, role: existingUser.role}, process.env.MY_SECRET_KEY, {expiresIn: "1h"});
        logger.info("Login successful");

        res.status(200).json({
            message: "Login successful",
            token, role: existingUser.role
        });
    }
    catch (err) {
        logger.error(err.message);
        next(err);
    }
}

module.exports = {
    signup,
    login
};