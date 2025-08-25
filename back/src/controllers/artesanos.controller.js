const pool = require("../config/conexion_DB");

// Listar todos
const getArtesanos = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM artesanos");
    res.json(rows);
};

// Crear
const createArtesano = async (req, res) => {
    const { nombre, ciudad } = req.body;
    await pool.query("INSERT INTO artesanos (nombre, ciudad) VALUES (?, ?)", [nombre, ciudad]);
    res.json({ message: "Artesano agregado correctamente" });
};

module.exports = { getArtesanos, createArtesano };