const mysql = require("mysql2/promise");
require("dotenv").config();

async function alterTable() {
    const pool = mysql.createPool({
        host: process.env.DB_HOST || "localhost",
        user: process.env.DB_USER || "root",
        password: process.env.DB_PASS || "Daniel142417$",
        database: process.env.DB_NAME || "db_distribucionmercancia",
        port: process.env.DB_PORT || 3306
    });

    const query = `ALTER TABLE clientes ADD COLUMN sector VARCHAR(150)`;

    try {
        await pool.query(query);
        console.log("Columna 'sector' añadida a la tabla 'clientes'");
    } catch (err) {
        if (err.code === "ER_DUP_FIELDNAME") {
            console.log("La columna 'sector' ya existe.");
        } else {
            console.error("Error alterando tabla:", err);
        }
    } finally {
        pool.end();
    }
}

alterTable();
