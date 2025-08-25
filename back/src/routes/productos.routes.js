const express = require("express");
const { getProductos, createProducto } = require("../controllers/productos.controller");

const router = express.Router();

router.get("/", getProductos);
router.post("/", createProducto);

module.exports = router;