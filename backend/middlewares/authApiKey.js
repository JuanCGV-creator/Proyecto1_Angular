const db = require("../config/db");

const authApiKey = async (req, res, next) => {
    // Buscar la cabecera estándar de las APIs
    const apiKey = req.headers["x-api-key"];

    if (!apiKey) {
        return res.status(401).json({ 
            success: false, 
            error: "Acceso Denegado. Falta la cabecera 'x-api-key'." 
        });
    }

    try {
        // Buscar la llave en la base de datos
        const [rows] = await db.query(
            "SELECT id, empresa_cliente, nivel_suscripcion, estado FROM api_keys WHERE llave_secreta = ?",
            [apiKey]
        );

        if (rows.length === 0) {
            return res.status(403).json({ 
                success: false, 
                error: "La 'x-api-key' proporcionada es inválida." 
            });
        }

        const clientData = rows[0];

        if (clientData.estado !== 'Activo') {
            return res.status(403).json({ 
                success: false, 
                error: "Suscripción suspendida o inactiva." 
            });
        }

        // Guardar la información del consumidor en el request para que las rutas puedan leerla
        req.apiConsumer = clientData;
        next();
        
    } catch (err) {
        console.error("Error verificando API Key:", err);
        return res.status(500).json({ success: false, error: "Error interno del servidor DaaS" });
    }
};

module.exports = authApiKey;
