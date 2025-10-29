// Servicio web para probar POST /login con Postman

// Importa express
const express = require("express");
const app = express();

// Middleware: permite que Express interprete JSON en el cuerpo de la petición
app.use(express.json());

// Ruta POST /login
// Espera recibir JSON con los campos "usuario" y "contrasena"
app.post("/login", (req, res) => {
  console.log(req.body); // ✅ Corregido: imprime lo que llega desde Postman

  const { usuario, contrasena } = req.body; // Extrae los datos del body

  // Datos de ejemplo para la práctica
  if (usuario === "admin" && contrasena === "1234") {
    // Autenticación correcta -> estado 200
    return res.json({ mensaje: "Autenticación satisfactoria" });
  }

  // Si no coincide -> estado 401 (no autorizado)
  return res.status(401).json({ error: "Error en la autenticación" });
});

// Inicia el servidor en el puerto 3000
app.listen(3000, () => {
  console.log("Servidor activo en http://localhost:3000");
});
