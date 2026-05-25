const express = require("express");
const router = express.Router();
const validateToken = require("../middleware/validateToken");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    getBooks,
    addBooks,
    updateBooks,
    partialUpdate,
    deleteBooks
} = require("../controllers/bookController");

router.use(validateToken);

router.get("/", getBooks);
router.post("/", adminMiddleware, addBooks);
router.put("/:id", adminMiddleware, updateBooks);
router.patch("/:id", adminMiddleware, partialUpdate);
router.delete("/:id", adminMiddleware, deleteBooks);

module.exports = router;