const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/budget", require("./routes/budgetRoutes"));
app.use("/api/expense", require("./routes/expenseRoutes"));
app.use("/api/savings", require("./routes/savingsRoutes"));
app.use("/api/mood", require("./routes/moodRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

module.exports = app;
