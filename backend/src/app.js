const express = require("express");
const cors = require("cors");
const corsOptions = require("./config/cors");
const routes = require("./routes");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors(corsOptions));
app.use(express.json({ limit: "10kb" }));

app.use("/", routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;