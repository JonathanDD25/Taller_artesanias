const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

//middlewares
app.use(cors());
app.use(express.json({limit:"50mb"}));
app.use(express.urlencoded({ extended: true, limit: "50mb"}));

// rutas
app.use(`/api/equipos`, require(`./routes/artesanos.routes`));

module.exports = app;