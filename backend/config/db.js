
const mysql = require("mysql2");
const fs = require("fs");

require("dotenv").config();

// Leer certificado guardado en Render
const rutaCertificado = "/etc/secrets/ca.pem";
const ca = fs.readFileSync(rutaCertificado, "utf8");

const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 12988),

    ssl: {
        ca: ca,
        rejectUnauthorized: true
    }
});

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con Aiven:", error.message);
        return;
    }

    console.log("¡Conexión con Aiven MySQL establecida correctamente!");
    console.log("Base de datos:", process.env.DB_NAME);
});

module.exports = conexion;
