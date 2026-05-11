const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");
const csvParser = require("csv-parser");
const { Readable } = require("stream");
const xlsx = require("xlsx");

const upload = multer({ storage: multer.memoryStorage() });

// ====================== CRUD CLIENTES ======================

// GET: Obtener todos los clientes
router.get("/", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM clientes ORDER BY id DESC");
        res.json({ clientes: rows });
    } catch (error) {
        console.error("Error al obtener clientes:", error);
        res.status(500).json({ error: "Error al obtener los clientes" });
    }
});

// GET: Obtener un cliente por ID
router.get("/:id", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM clientes WHERE id = ?", [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: "Cliente no encontrado" });
        res.json({ cliente: rows[0] });
    } catch (error) {
        console.error("Error al obtener el cliente:", error);
        res.status(500).json({ error: "Error al obtener el cliente" });
    }
});

// POST: Importar masivamente desde CSV o Excel
router.post("/importar", upload.single("file"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No se encontró el archivo" });
    }

    let results = [];

    // Si es Excel
    if (req.file.originalname.endsWith('.xlsx')) {
        try {
            const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
            const sheetName = workbook.SheetNames[0];
            results = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: "" });
        } catch (e) {
            return res.status(500).json({ error: "Error procesando archivo Excel" });
        }
    }

    const processData = async () => {
        let insertados = 0;
        let actualizados = 0;
        let errores = 0;

        for (const rawRow of results) {
            // Normalizar cabeceras a minúsculas y sin espacios a los lados
            const row = {};
            for (let key in rawRow) {
                row[key.toLowerCase().trim()] = rawRow[key];
            }

            const nombre = row.nombre || row['nombre completo'] || row['razón social'] || row['razon social'] || row.name;
            const documento = row.documento || row.nit || row.cedula || row.cédula || row.cc || row.id;

            if (!nombre || !documento) {
                errores++;
                continue;
            }

            const correo = row.correo || row.email;
            const telefono = row.telefono || row.celular || row.teléfono;
            const direccion = row.direccion || row.dirección;
            const ciudad = row.ciudad || row.municipio;
            const tipoEmpresa = row.tipo_empresa || row['tipo empresa'] || row['tipo de empresa'];
            const sector = row.sector || row.industria;
            const estado = row.estado || row.status || 'Activo';

            try {
                const query = `
                        INSERT INTO clientes 
                        (nombre, documento, correo, telefono, direccion, ciudad, tipo_empresa, sector, estado) 
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        ON DUPLICATE KEY UPDATE
                        nombre = VALUES(nombre),
                        correo = VALUES(correo),
                        telefono = VALUES(telefono),
                        direccion = VALUES(direccion),
                        ciudad = VALUES(ciudad),
                        tipo_empresa = VALUES(tipo_empresa),
                        sector = VALUES(sector),
                        estado = VALUES(estado)
                    `;
                const [result] = await db.query(query, [
                    nombre.toString().trim(),
                    documento.toString().trim(),
                    correo?.toString().trim() || null,
                    telefono?.toString().trim() || null,
                    direccion?.toString().trim() || null,
                    ciudad?.toString().trim() || null,
                    tipoEmpresa?.toString().trim() || null,
                    sector?.toString().trim() || null,
                    estado.toString().trim()
                ]);

                // Cuando es ON DUPLICATE KEY UPDATE, affectedRows=1 (insert), 2 (update), 0 (unchanged)
                if (result.insertId && result.affectedRows === 1) {
                    insertados++;
                } else {
                    actualizados++;
                }
            } catch (err) {
                console.error("Error insertando cliente desde CSV:", err);
                errores++;
            }
        }

        res.json({
            success: true,
            message: `Importación completada. \nInsertados: ${insertados}\nActualizados: ${actualizados}\nErrores: ${errores}`,
            stats: { insertados, actualizados, errores }
        });
    };

    if (req.file.originalname.endsWith('.csv')) {
        const stream = Readable.from(req.file.buffer);
        stream.pipe(csvParser())
            .on("data", (data) => results.push(data))
            .on("end", async () => { await processData(); })
            .on("error", (error) => res.status(500).json({ error: "Error leyendo CSV" }));
    } else {
        // Ya es array desde el Excel
        await processData();
    }
});

// POST: Crear un nuevo cliente
router.post("/", async (req, res) => {
    const { nombre, documento, correo, telefono, direccion, ciudad, tipo_empresa, sector, estado } = req.body;

    if (!nombre || !documento) {
        return res.status(400).json({ error: "Nombre y Documento son requeridos" });
    }

    try {
        const query = `
            INSERT INTO clientes 
            (nombre, documento, correo, telefono, direccion, ciudad, tipo_empresa, sector, estado) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const [result] = await db.query(query, [
            nombre, documento, correo || null, telefono || null, direccion || null, ciudad || null, tipo_empresa || null, sector || null, estado || 'Activo'
        ]);

        res.status(201).json({ success: true, id: result.insertId, message: "Cliente creado" });
    } catch (error) {
        console.error("Error al crear cliente:", error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: "El documento ya está registrado" });
        }
        res.status(500).json({ error: "Error al crear el cliente" });
    }
});

// PUT: Actualizar un cliente existente
router.put("/:id", async (req, res) => {
    const { nombre, documento, correo, telefono, direccion, ciudad, tipo_empresa, sector, estado } = req.body;
    const { id } = req.params;

    if (!nombre || !documento) {
        return res.status(400).json({ error: "Nombre y Documento son requeridos" });
    }

    try {
        const query = `
            UPDATE clientes 
            SET nombre = ?, documento = ?, correo = ?, telefono = ?, direccion = ?, ciudad = ?, tipo_empresa = ?, sector = ?, estado = ?
            WHERE id = ?
        `;
        const [result] = await db.query(query, [
            nombre, documento, correo || null, telefono || null, direccion || null, ciudad || null, tipo_empresa || null, sector || null, estado || 'Activo', id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Cliente no encontrado" });
        }
        res.json({ success: true, message: "Cliente actualizado exitosamente" });
    } catch (error) {
        console.error("Error al actualizar cliente:", error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: "El documento ya está registrado para otro cliente" });
        }
        res.status(500).json({ error: "Error al actualizar el cliente" });
    }
});

// DELETE: Eliminar un cliente
router.delete("/:id", async (req, res) => {
    try {
        const [result] = await db.query("DELETE FROM clientes WHERE id = ?", [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Cliente no encontrado" });
        }
        res.json({ success: true, message: "Cliente eliminado" });
    } catch (error) {
        console.error("Error al eliminar cliente:", error);
        res.status(500).json({ error: "Error al eliminar el cliente" });
    }
});

module.exports = router;
