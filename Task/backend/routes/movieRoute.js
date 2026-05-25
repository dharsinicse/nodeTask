const express = require("express");
const router = express.Router();
const {createMovie, getMovies, updateMovie, deleteMovie} = require("../controllers/movieController");
const validateMiddleware = require("../middlewares/validateMiddleware");
const authMiddleware = require("../middlewares/authMiddleware");
const movieValidationSchema = require("../validators/movieValidator");

router.post("/", authMiddleware, validateMiddleware(movieValidationSchema), createMovie);
router.get("/", getMovies);
router.put("/:id", authMiddleware, validateMiddleware(movieValidationSchema), updateMovie);
router.delete("/:id", authMiddleware, deleteMovie);

module.exports = router;