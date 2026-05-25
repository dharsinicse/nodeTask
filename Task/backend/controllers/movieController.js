const { ObjectId } = require("mongodb");
const logger = require("../utils/logger"); 
const createMovie = async (req, res, next) => {
    try {
        const moviesCollection = req.connection.collection("movies");

        logger.info("Create movie request received", {
            userId: req.user.id,
            title: req.body.title
        });

        await moviesCollection.insertOne({
            title: req.body.title,
            runtime: req.body.runtime,
            year: req.body.year,
            language: req.body.language,
            plot: req.body.plot,
            userId: req.user.id
        });

        logger.info("Movie created successfully", {
            userId: req.user.id,
            title: req.body.title
        });

        res.status(201).json({
            success: true,
            message: "Movie Added"
        });

    } catch (err) {
        logger.error("Create movie error", {
            message: err.message
        });
        next(err);
    }
};

const getMovies = async (req, res, next) => {
    try {
        const moviesCollection = req.connection.collection("movies");

        let page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 5;
        let skip = (page - 1) * limit;

        logger.info("Fetch movies request", {
            page,
            limit
        });

        const pipeline = [
            {
                $match: {}
            },
            {
                $project: {
                    _id: 1,
                    title: 1,
                    runtime: 1,
                    year: 1,
                    language: 1,
                    plot: 1
                }
            },
            {
                $skip: skip
            },
            {
                $limit: limit
            }
        ];

        const mve = moviesCollection.aggregate(pipeline);
        const movies = await mve.toArray();
        const totalMovies = await moviesCollection.countDocuments();

        res.status(200).json({
            data: movies,
            totalPages: Math.ceil(totalMovies / limit),
            currentPage: page
        });

    } catch (err) {
        logger.error("Get movies error", {
            message: err.message
        });
        next(err);
    }
};

const updateMovie = async (req, res, next) => {
    try {
        const moviesCollection = req.connection.collection("movies");

         logger.info("Update movie request received", {
            movieId: req.params.id,
            userId: req.user.id
        });

        await moviesCollection.updateOne(
            {
                _id: new ObjectId(req.params.id),
                userId: req.user.id
            },
            {
                $set: {
                    title: req.body.title,
                    runtime: req.body.runtime,
                    year: req.body.year,
                    language: req.body.language,
                    plot: req.body.plot
                }
            }
        );
        return res.status(200).json({ message: "Movie Updated" });
    } catch (err) {
        ogger.error("Update movie error", {
            message: err.message
        });
        next(err);
    }
};

const deleteMovie = async (req, res, next) => {
    try {
        const moviesCollection = req.connection.collection("movies");

        logger.info("Delete movie request received", {
            movieId: req.params.id,
            userId: req.user.id
        });

        await moviesCollection.deleteOne({
            _id: new ObjectId(req.params.id),
            userId: req.user.id
        });
        return res.status(200).json({ message: "Movie Deleted" });
    } catch (err) {
        logger.error("Delete movie error", {
            message: err.message
        });
        next(err);
    }
};

module.exports = {
    createMovie,
    getMovies,
    updateMovie,
    deleteMovie
};