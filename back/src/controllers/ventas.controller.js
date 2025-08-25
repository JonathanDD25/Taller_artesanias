const pool = require("../config/conexion_DB");

// Listar todos
const getVentas = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM ventas");
    res.json(rows);
};

// Crear
const createVenta = async (req, res) => {
    const { fecha_venta, id_artesano, id_producto, cantidad } = req.body;
    await pool.query(
    "INSERT INTO ventas (fecha_venta, id_artesano, id_producto, cantidad) VALUES (?, ?, ?, ?)",
    [fecha_venta, id_artesano, id_producto, cantidad]
    );
    res.json({ message: "Venta registrada correctamente" });
};

module.exports = { getVentas, createVenta };