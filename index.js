const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { connect } = require("./config/db");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));

app.listen(process.env.PORT, async () => {
  try {
    await connect();
  } catch (error) {
    console.error("DB connection failed:", error);
  }

  console.log(`Server is listening on port ${process.env.PORT}`);
});
