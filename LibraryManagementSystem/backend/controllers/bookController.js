const Books = require("../books/booksModel");
// const {
//     readBooks,
//     writeBooks
// } = require("../utils/fileHandler");
const logger = require("../utils/winstonLogger");
const bookSchema = require("../validation/bookValidation");

async function getBooks(req, res, next) {
    try {
        const books = await Books.find({
            isDeleted: false
        });

        res.status(200).json({
            message: "Books fetched successfully",
            data: books
        });
    } catch (err) {
        logger.error(err.message);
        next(err);
    }
}

async function addBooks(req, res, next) {
    try {
        const { error } = bookSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                message: error.details[0].message
            });
        }

        const { bookName, author, price } = req.body;
        const newBook = {
            bookName,
            author,
            price
        };

        const createdBook = await Books.create(newBook);
        logger.info(createdBook);

        res.status(201).json({
            message: "Book added successfully",
            data: createdBook
        });
    } catch (err) {
        logger.error(err.message);
        next(err);
    }
}

async function updateBooks(req, res, next) {
    try {
        const id = req.params.id;
        const { bookName, author, price } = req.body;
        const updatedBook = await Books.findByIdAndUpdate(
            id,
            {
                bookName, author, price
            },
            {
                new: true
            }
        );

        if (!updatedBook || updatedBook.isDeleted) {
            return res.status(404).json({
                message: "Book not found"
            });
        }
        logger.info(`Book updated: ${id}`);

        res.status(200).json({
            message: "Book updated successfully",
            data: updatedBook
        });
    } catch (err) {
        logger.error(err.message);
        next(err);
    }
}

async function partialUpdate(req, res, next) {
    try {
        const id = req.params.id;
        const updatedBook = await Books.findByIdAndUpdate(
            id, req.body,
            {
                new: true
            }
        );

        if (!updatedBook || updatedBook.isDeleted) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            data: updatedBook
        });
    } catch (err) {
        logger.error(err.message);
        next(err);
    }
}

async function deleteBooks(req, res, next) {
    try {
        const id = req.params.id;
        const deletedBook = await Books.findByIdAndUpdate(
            id,
            {
                isDeleted: true
            },
            {
                new: true
            }
        );

        if (!deletedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }
        logger.info(`Book deleted: ${id}`);

        res.status(200).json({
            message: "Book deleted successfully"
        });
    } catch (err) {
        logger.error(err.message);
        next(err);
    }
}

module.exports = {
    getBooks,
    addBooks,
    updateBooks,
    partialUpdate,
    deleteBooks
};