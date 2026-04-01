const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");

require("dotenv").config();
const PORT = process.env.PORT || 4005;

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}));

// Database connection
const dbConnect = require("./config/database");
dbConnect();

// Route import and mount
const user = require("./routes/user");
const blog = require("./routes/blog");

app.use("/api/v1", user);
app.use("/api/v1", blog);

// Activate
app.listen(PORT, () => {
    console.log(`Server running at ${PORT}`);
});

app.get("/", (req, res) => {
    res.send("<h1>BlogAuth app</h1>");
});
