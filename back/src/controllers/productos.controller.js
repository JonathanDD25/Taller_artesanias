const pool = require("../config/conexion_DB");

// Listar todos
const getProductos = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM productos");
    res.json(rows);
};

// Crear
const createProducto = async (req, res) => {
    const { nombre, precio, stock, id_artesano } = req.body;
    await pool.query(
    "INSERT INTO productos (nombre, precio, stock, id_artesano) VALUES (?, ?, ?, ?)",
    [nombre, precio, stock, id_artesano]
    );
    res.json({ message: "Producto agregado correctamente" });
};

module.exports = { getProductos, createProducto };