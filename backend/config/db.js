
const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "tienda_informatica",
    port: 3306
});

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con XAMPP:", error.message);
        return;
    }

    console.log("¡Conexión a XAMPP MySQL establecida correctamente!");
});

module.exports = conexion;
