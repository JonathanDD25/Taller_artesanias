const express = require("express");
const { getArtesanos, createArtesano } = require("../controllers/artesanos.controller");

const router = express.Router();

router.get("/", getArtesanos);
router.post("/", createArtesano);

module.exports = router;

