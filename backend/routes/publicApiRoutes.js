const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET: Listar clientes públicos (Con filtros de sector y ciudad)
router.get("/", async (req, res) => {
    // Extraer filtros de la URL (Ejemplo: ?sector=Textil&ciudad=Bogotá)
    const { sector, ciudad, limit = 50, offset = 0 } = req.query;

    console.log(`[B2B API] Empresa '${req.apiConsumer.empresa_cliente}' (${req.apiConsumer.nivel_suscripcion}) solicitando datos...`);

    try {
        // Validación de niveles de suscripción para monetización (Ej: ocultar datos a cuentas no-Premium)
        let campos = "id, nombre, documento, correo, telefono, direccion, ciudad, tipo_empresa, sector";
        
        if (req.apiConsumer.nivel_suscripcion !== 'Premium') {
            // Un usuario 'Standard' o con otro plan solo verá nombre y correo
            campos = "nombre, correo";
        }

        let query = `
            SELECT ${campos} 
            FROM clientes 
            WHERE estado = 'Activo'
        `;
        const params = [];

        if (sector) {
            query += " AND sector = ?";
            params.push(sector);
        }

        if (ciudad) {
            query += " AND ciudad = ?";
            params.push(ciudad);
        }

        query += " ORDER BY id DESC LIMIT ? OFFSET ?";
        params.push(Number(limit), Number(offset));

        const [rows] = await db.query(query, params);
        
        // Retornar información
        res.json({
            success: true,
            consumer: req.apiConsumer.empresa_cliente,
            count: rows.length,
            data: rows
        });

    } catch (error) {
        console.error("Error en Public API GET /clientes:", error);
        res.status(500).json({ success: false, error: "Error consultando los datos." });
    }
});

module.exports = router;
