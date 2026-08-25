require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");
const reviewRoutes = require("./src/routes/review.route");

const app = express();
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Review API is running" });
});

app.use("/reviews", reviewRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
