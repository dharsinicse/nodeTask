const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const app = express();

const connectionMiddleware = require("./middlewares/database");
const movieRoutes = require("./routes/movieRoute");
const authRoutes = require("./routes/authRoutes");
const errorMiddleware = require("./middlewares/errorMiddleware");

app.use(cors());
app.use(express.json());
app.use(connectionMiddleware);
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});