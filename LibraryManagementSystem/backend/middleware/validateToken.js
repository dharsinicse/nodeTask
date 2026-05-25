const jwt = require("jsonwebtoken");
const logger = require("../utils/winstonLogger");
const validateToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({
                message: "Token missing"
            });
        }

        const token = authHeader.split(" ")[1];
        if(!token){ 
            return res.status(401).json({ 
                message:"invalid token format" 
            }) 
        }
        // console.log(token);

        const decoded = jwt.verify(token, process.env.MY_SECRET_KEY);
        // console.log(decoded);
        req.user = decoded;
        next();
    }
    catch (err) {
        logger.error("Invalid token")
        return res.status(401).json({
            message: "Invalid token"
        });
    }
};
module.exports = validateToken;