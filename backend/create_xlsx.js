const ExcelJS = require('exceljs');
const path = require('path');

async function createTemplate() {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Clientes');

    sheet.columns = [
        { header: 'nombre', key: 'nombre', width: 30 },
        { header: 'documento', key: 'documento', width: 20 },
        { header: 'correo', key: 'correo', width: 25 },
        { header: 'telefono', key: 'telefono', width: 20 },
        { header: 'direccion', key: 'direccion', width: 30 },
        { header: 'ciudad', key: 'ciudad', width: 20 },
        { header: 'tipo_empresa', key: 'tipo_empresa', width: 25 },
        { header: 'sector', key: 'sector', width: 40 },
        { header: 'estado', key: 'estado', width: 15 }
    ];

    const headerRow = sheet.getRow(1);
    headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    headerRow.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF0070C0' }
    };
    headerRow.alignment = { vertical: 'middle', horizontal: 'center' };

    sheet.addRow({
        nombre: 'Empresa Ejemplo S.A.',
        documento: 'NIT900123',
        correo: 'contacto@ejemplo.com',
        telefono: '3001234567',
        direccion: 'Calle Falsa 123',
        ciudad: 'Bogotá',
        tipo_empresa: 'Mayorista',
        sector: 'Industria Automotriz y Electrodomésticos',
        estado: 'Activo'
    });

    for (let i = 2; i <= 100; i++) {
        sheet.getCell(`G${i}`).dataValidation = {
            type: 'list',
            allowBlank: true,
            formulae: ['"Persona Natural,Distribuidor Oficial,Mayorista,Minorista"']
        };

        sheet.getCell(`H${i}`).dataValidation = {
            type: 'list',
            allowBlank: true,
            formulae: ['"Industria Agroalimentaria y Bebidas,Industria Textil y Confección,Industria Química y Petroquímica,Industria Minero-Energética,Industria de la Construcción y Metalmecánica,Industria Automotriz y Electrodomésticos"']
        };

        sheet.getCell(`I${i}`).dataValidation = {
            type: 'list',
            allowBlank: true,
            formulae: ['"Activo,Pendiente,Inactivo"']
        };
    }

    const outPath = 'c:\\Users\\RYZEN\\Desktop\\Proyecto1\\documentos\\plantilla_clientes.xlsx';
    await workbook.xlsx.writeFile(outPath);
    console.log("Plantilla Excel generada en: " + outPath);
}

createTemplate().catch(console.error);
