const mysql = require("mysql2/promise");
require("dotenv").config();
const crypto = require("crypto");

async function setupDatabase() {
    const pool = mysql.createPool({
        host: process.env.DB_HOST || "localhost",
        user: process.env.DB_USER || "root",
        password: process.env.DB_PASS || "Daniel142417$",
        database: process.env.DB_NAME || "db_distribucionmercancia",
        port: process.env.DB_PORT || 3306
    });

    try {
        // 1. Crear tabla api_keys
        console.log("Creando tabla de api_keys...");
        await pool.query(`
            CREATE TABLE IF NOT EXISTS api_keys (
                id INT AUTO_INCREMENT PRIMARY KEY,
                empresa_cliente VARCHAR(255) NOT NULL,
                llave_secreta VARCHAR(100) NOT NULL UNIQUE,
                nivel_suscripcion VARCHAR(50) DEFAULT 'Standard',
                estado ENUM('Activo', 'Inactivo') DEFAULT 'Activo',
                fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // 2. Generar una llave de prueba e insertarla
        const demoKey = "sk_demo_" + crypto.randomBytes(16).toString("hex");
        
        // Verificar si ya existe alguna
        const [existing] = await pool.query("SELECT * FROM api_keys LIMIT 1");
        
        if (existing.length === 0) {
            console.log("Insertando llave de prueba inicial...");
            await pool.query(`
                INSERT INTO api_keys (empresa_cliente, llave_secreta, nivel_suscripcion, estado)
                VALUES (?, ?, ?, ?)
            `, ["Empresa XYZ de Prueba", demoKey, "Premium", "Activo"]);
            console.log(`\n================================`);
            console.log(`LLAVE DE ACCESO GENERADA PARA POSTMAN:`);
            console.log(`${demoKey}`);
            console.log(`================================\n`);
        } else {
            console.log("Ya existen llaves en la base de datos.");
            console.log("Tu llave actual es: ", existing[0].llave_secreta);
        }

    } catch (err) {
        console.error("Error ajustando BD:", err);
    } finally {
        pool.end();
    }
}

setupDatabase();
