const connect = require("../config/db");
const logger = require("../utils/logger");

const connectionMiddleware = async (req, res, next) => {
    try {
        const db = await connect();
        req.connection = db;
        logger.info("Database connected successfully");
        next();
    }catch(err){

        logger.error("Database connection failed", {
            message: err.message
        });

        return res.status(500).json({
            success: false,
            message: "Connection failed"
        });
    }
};

module.exports = connectionMiddleware;