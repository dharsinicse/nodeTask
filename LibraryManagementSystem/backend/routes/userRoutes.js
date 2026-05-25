const express = require("express");
const router = express.Router();

const validateToken = require("../middleware/validateToken");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    getUsers,
    changeRole
} = require("../controllers/userController");

router.use(validateToken);
router.use(adminMiddleware);
router.get("/", getUsers);
router.patch("/:id", changeRole);

module.exports = router;