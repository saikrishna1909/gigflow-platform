require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/gigs", require("./routes/gigRoutes"));
app.use("/api/bids", require("./routes/bidRoutes"));


app.get("/", (req, res) => {
  res.send("GigFlow backend is running");
});

app.listen(process.env.PORT, () => {
//   console.log("JWT SECRET:", process.env.JWT_SECRET);
  console.log(`Server running on port ${process.env.PORT}`);
});
