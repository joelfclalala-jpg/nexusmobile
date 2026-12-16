
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");

const fabricantesRoutes = require("./routes/fabricantes");
const articulosRoutes = require("./routes/articulos");

const app = express();

// CONFIGURACIONES
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// RUTAS
app.use("/api/fabricantes", fabricantesRoutes);
app.use("/api/articulos", articulosRoutes);

// PAGINA PRINCIPAL
app.get("/", (req, res) => {
    res.json({
        mensaje: "Bienvenido a TECHZONE"
    });
});

// PROBAR CONEXION CON AIVEN
app.get("/api/prueba", (req, res) => {
    conexion.query("SELECT DATABASE() AS base_datos, 1 AS conexion", (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al conectar con Aiven MySQL",
                error: error.message
            });
        }

        res.json({
            mensaje: "TECHZONE conectado correctamente con Aiven MySQL",
            resultados
        });
    });
});

// INICIAR SERVIDOR
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor TECHZONE funcionando en puerto ${PORT}`);
});
