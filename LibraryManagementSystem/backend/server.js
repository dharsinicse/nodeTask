// env config
const dotenv = require("dotenv");
dotenv.config();

// package imp
const express = require("express");
const cors = require("cors");
const fs = require("fs/promises");
const path = require("path");
const mongoose = require('mongoose');

// app init
const app = express();
const PORT = process.env.PORT;

// mware imp
const limiter = require("./middleware/rateLimiter");
const morganLogger = require("./middleware/logger");
const errorMiddleware = require("./middleware/errorMiddleware");

// logger imp
const winstonLogger = require("./utils/winstonLogger");

// route imp
const route = require("./routes/bookRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

// 
app.use(express.json());

app.use(cors());
// app.use(cors({origin: true, credentials: true}));

// console.log(PORT);

app.use(limiter);

app.use(morganLogger);

// routes
app.use("/books", route);
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

// 
app.use(errorMiddleware);

mongoose.connect(process.env.MONGO_URL)
  .then(() => winstonLogger.info('Connected!')).catch(err => winstonLogger.error(err));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    winstonLogger.info(`Server running on port ${PORT}`);
});

const MY_SECRET_KEY = process.env.MY_SECRET_KEY;
// console.log(MY_SECRET_KEY);


const folder = path.join(__dirname, "data");
const file = path.join(folder, "books.json");

async function initialise(){
    await fs.mkdir(folder, {recursive: true});
    try{
        await fs.access(file);
    }
    catch {
        await fs.writeFile(file, JSON.stringify([], null, 2));
        console.log("books.json file created");
    }
}
initialise();

/* function readBooks() {
    const data = fs.readFileSync(file, "utf-8");
    return JSON.parse(data);
}

function writeBooks(data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

app.get("/books", (req, res) => {
    const books = readBooks();
    const activeBooks = books.filter((b) => !b.isDeleted);
    res.status(200).json({
        message: "Book fetched successfully", data: activeBooks,
    });
});

app.post("/books", (req, res) => {
    const {bookName, author, price} = req.body;
    if(!bookName || !author || !price) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }
    const books = readBooks();
    const newBook = {
        id: Date.now(), bookName, author, price: Number(price), isBorrowed: false, borrowedBy: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), isDeleted: false,
    };
    books.push(newBook);
    writeBooks(books);
    res.status(201).json({
        message: "Book added successfully", data: newBook
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); */

/* function addBooks() {
    rl.question("Enter book id:", (id) => {
        rl.question("Enter book name:", (bookName) => {
            rl.question("Enter author name:", (author) => {
                rl.question("Enter price:", (price) => {
                    const books = readBooks();
                    const addnew = {
                        id: Date.now(), bookName, author, price: Number(price), isBorrowed: false, borrowedBy: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), isDeleted: false,
                    };
                    books.push(addnew);
                    writeBooks(books);
                    console.log("Book added successfully");
                    menu();
                });
            });
        });
    });
}

function borrowBook() {
    rl.question("Enter book ID to borrow: ", (id) => {
        rl.question("Enter borrower name: ", (name) => {
            const books = readBooks();
            const book = books.find((b) => b.id === Number(id) && !b.isDeleted);
            if (!book) {
                console.log("Book not found");
            } else if(book.isBorrowed) {
                console.log("Book already borrowed");
            } else {
                book.isBorrowed = true;
                book.borrowedBy = name;
                book.updatedAt = new Date().toISOString();
                writeBooks(books);
                console.log("Book borrowed successfully");
            }
            menu();
        });
    });
}

function returnBook() {
    rl.question("Enter book ID to return: ", (id) => {
        const books = readBooks();
        const book = books.find( (b) => b.id === Number(id) && !b.isDeleted);
        if (!book) {
            console.log("Boook not found");
        } else if (!book.isBorrowed) {
            console.log("Book not borrowed");
        } else {
            book.isBorrowed = false;
            book.borrowedBy = "";
            book.updatedAt = new Date().toISOString();
            writeBooks(books);
            console.log("Book returned successfully");
        }
        menu();
    });
}

function softDelete(){
    rl.question("Enter damaged book id:", (id) => {
        const books = readBooks();
        const book = books.find((b) => b.id === Number(id));
        if(!book) {
            console.log("Book not found");
        } else {
            book.isDeleted = true;
            book.updatedAt = new Date().toISOString();
            writeBooks(books);
            console.log("Soft deleted successfully");
        }
        menu();
    });
}

function viewBooks(){
    const books = readBooks();
    const activeBooks = books.filter((b) => !b.isDeleted);
    console.log("Available books:");
    console.log(activeBooks);
    menu();
}

function menu() {
    console.log(`
        1. Add book
        2. Borrow book
        3. Return book
        4. Soft delete damaged book
        5. View books
        6. Exit
        `);
        rl.question("Enter choice:", (choice) => {
            if (choice == 1){
                addBooks();
            } else if (choice == 2) {
                borrowBook();
            } else if (choice == 3){
                returnBook();
            } else if (choice == 4) {
                softDelete();
            } else if (choice == 5) {
                viewBooks();
            } else {
                rl.close();
            }
        });
}
menu(); */


// req => Server => route => errorMiddleware(validateToken) => controller(catch) => next(err) => errorMiddleware(err) => res 