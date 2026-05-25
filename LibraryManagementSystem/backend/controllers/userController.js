const Users = require("../users/model");
// const {
//     readUsers,
//     writeUsers
// } = require("../utils/fileHandler");
const logger = require("../utils/winstonLogger");

async function getUsers(req, res, next) {
    try {
        const users = await Users.find({
            isDeleted: false
        }).select("username role");

        res.status(200).json({
            message: "Users fetched successfully",
            data: users
        });
    } catch (err) {
        logger.error(err.message);
        next(err);
    }
}

async function changeRole(req, res, next) {
    try {
        const id = req.params.id;
        const user = await Users.findById(id);

        if (!user || user.isDeleted) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        if (user.role === "admin") {
            user.role = "user";
        }
        else {
            user.role = "admin";
        }

        await user.save();
        logger.info(`Role updated for user ${id}`);

        res.status(200).json({
            message: "Role updated successfully",
            data: user
        });
    } catch (err) {
        logger.error(err.message);
        next(err);
    }
}

module.exports = {
    getUsers,
    changeRole
};