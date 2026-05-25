const mongoose = require("mongoose");
const logger = require("../utils/logger"); 
let connection = null;
async function connect() {
    try {
        if (connection) {
            logger.info("Using Existing Connection");
            return connection;
        }
    
        const mongooseInstance = await mongoose.connect(
            process.env.DB_URL,
            {
                maxPoolSize: 10
            }
        );
        connection = mongooseInstance.connection;
        logger.info("MongoDB Connected");
        return connection;
        
    } catch (err) {
        logger.info("DB Connection Error:", err);
        process.exit(1);
    }
}

module.exports = connect;