const mysql = require("mysql2/promise");
require("dotenv").config();

async function createTable() {
    const pool = mysql.createPool({
        host: process.env.DB_HOST || "localhost",
        user: process.env.DB_USER || "root",
        password: process.env.DB_PASS || "Daniel142417$",
        database: process.env.DB_NAME || "db_distribucionmercancia",
        port: process.env.DB_PORT || 3306
    });

    const query = `
        CREATE TABLE IF NOT EXISTS clientes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nombre VARCHAR(150) NOT NULL,
            documento VARCHAR(50) NOT NULL UNIQUE,
            correo VARCHAR(100),
            telefono VARCHAR(50),
            direccion VARCHAR(200),
            ciudad VARCHAR(100),
            tipo_empresa VARCHAR(100),
            estado ENUM('Activo', 'Pendiente', 'Inactivo') DEFAULT 'Activo',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    try {
        await pool.query(query);
        console.log("Tabla 'clientes' creada o verificada exitosamente.");
    } catch (err) {
        console.error("Error creando tabla:", err);
    } finally {
        pool.end();
    }
}

createTable();
