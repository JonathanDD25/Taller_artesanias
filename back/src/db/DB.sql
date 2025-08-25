CREATE DATABASE IF NOT EXISTS taller_1;
USE taller_1;

CREATE TABLE productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre_producto VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
);

CREATE TABLE artesano (
    id_artesano INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    contacto VARCHAR(50) NOT NULL
);

CREATE TABLE ventas (
    id_venta INT AUTO_INCREMENT PRIMARY KEY,
    id_artesano INT NOT NULL,
    fecha_venta DATE NOT NULL,
    FOREIGN KEY (id_artesano) REFERENCES artesano(id_artesano)
);

CREATE TABLE detalle_ventas (
    id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    id_venta INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
	subtotal DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (id_venta) REFERENCES ventas(id_venta),
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

INSERT INTO productos (nombre_producto, precio, stock) VALUES
('Collar artesanal', 15000.00, 10),
('Sombrero tejido', 35000.00, 5),
('Pulsera de cuero', 8000.00, 20),
('Bolso artesanal', 45000.00, 7),
('Figura en barro', 12000.00, 15);

INSERT INTO artesano (nombre, contacto) VALUES
('Juan Perez', '3001112233'),
('Maria Lopez', '3002223344'),
('Carlos Ramírez', '3003334455'),
('Ana Torres', '3004445566'),
('Luis Gomez', '3005556677');

INSERT INTO ventas (id_artesano, fecha_venta) VALUES
(1, '2025-07-21'),
(2, '2025-07-24'),
(3, '2025-07-29'),
(4, '2025-08-02'),
(5, '2025-08-06');

INSERT INTO detalle_ventas (id_venta, id_producto, cantidad, subtotal) VALUES
(1, 1, 2, 25000.00),   
(1, 3, 1, 7000.00),   
(2, 2, 1, 35000.00),   
(3, 4, 2, 60000.00),  
(4, 5, 3, 48000.00); 

-- los artesanos que mas han vendido.
SELECT 
    a.id_artesano,
    a.nombre AS nombre_artesano,
    SUM(d.subtotal) AS total_vendido
FROM artesano a
JOIN ventas v ON a.id_artesano = v.id_artesano
JOIN detalle_ventas d ON v.id_venta = d.id_venta
GROUP BY a.id_artesano, a.nombre
ORDER BY total_vendido DESC;

-- Consulta 1
SELECT p.nombre_producto,
        AVG(d.subtotal) AS promedio_ventas
FROM productos p
JOIN detalle_ventas d ON p.id_producto = d.id_producto
GROUP BY p.nombre_producto;

-- Consulta 2

WITH ventas_dia AS (
    SELECT v.fecha_venta,
            SUM(d.subtotal) AS total_dia
    FROM ventas v
    JOIN detalle_ventas d ON v.id_venta = d.id_venta
    GROUP BY v.fecha_venta
),
promedio_mes AS (
    SELECT AVG(total_dia) AS promedio_mensual
    FROM ventas_dia
)
SELECT vd.fecha_venta, vd.total_dia
FROM ventas_dia vd, promedio_mes pm
WHERE vd.total_dia > pm.promedio_mensual;
