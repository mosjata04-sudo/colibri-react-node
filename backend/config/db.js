const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: "localhost", 
    user: "root",
    password: "",
    database: "colibri_db"
});

conexion.connect((error) => {
    if (error) {
        console.error("Error de conexion:", error);
        return;
    }

    console.log("✅ Conexion exitosa a MySQL");
});

module.exports = conexion;