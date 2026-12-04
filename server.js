// Imports

const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const authRoutes = require("./routes/authRoutes");
const clientRoutes = require("./routes/clientRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const { requireAuth, checkUser } = require("./middleware/authMiddleware");

//neue Instanz
const app = express();
const port = process.env.PORT || 3000;

//Middleware
app.use(express.static("./public"));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

//Template Engine
app.use(expressLayouts);
app.set("layout", "./layouts/default");
app.set("view engine", "ejs");

// Configuration comes from the environment (.env), never from the code
const dbURI = process.env.MONGODB_URI;
if (!dbURI || !process.env.JWT_SECRET) {
  console.error("MONGODB_URI and JWT_SECRET must be set (see .env.example)");
  process.exit(1);
}

const db = async () => {
  try {
    await mongoose.connect(dbURI);
    console.log("connected to user database");
    app.listen(port, () => console.log(`Server started at port ${port}`));
  } catch (error) {
    console.error("Could not connect to the database:", error.message);
    process.exit(1);
  }
};
db();

//Routes

app.get("*", checkUser);
app.get("/", (req, res) => {
  res.render("index");
});
app.get("/dashboard", requireAuth, (req, res) => {
  res.render("dashboard");
});
app.get("/roomplan", requireAuth, (req, res) => {
  res.render("roomplan");
});
app.get("/help", requireAuth, (req, res) => {
  res.render("help");
});
app.use(authRoutes);
app.use(clientRoutes);
app.use(bookingRoutes);
