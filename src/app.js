require("dotenv").config();
const express = require("express");
const cookies = require("cookie-parser");
const mongoose = require("mongoose");
const errorHandler = require("./middlewares/errorHandlar");
const notFound = require("./middlewares/notFound");
const { limiter } = require("./middlewares/limiter");
const app = express();
const cors = require("cors");
const xssSanitize = require("./middlewares/xss");

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
app.use(limiter);
app.use(express.json());
app.use(require("morgan")("dev"));
app.use(xssSanitize);
app.use(cookies());

app.get("/api/health", (req, res) =>
  res.status(200).json("everything is good"),
);
app.use("/api/v1/auth", require("./routes/auth.routes"));
app.use("/api/v1", require("./routes/protected.routes"));

app.use(errorHandler);
app.use(notFound);

const PORT = process.env.PORT;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log(`Database running successfuly`);

    app.listen(3000, () => {
      console.log("Server is runnuing good on ", PORT);
    });
  })
  .catch((e) => {
    console.log("Mongo error", e.message);
  });

// npm install express mongoose jsonwebtoken cookie-parser argon2 express-validator express-rate-limit xss-clean dotenv
