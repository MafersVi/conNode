// Importar módulos
const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const routes = require("./routes");

// Configurar variables de entorno
dotenv.config();

// Crear aplicación Express
const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(morgan("dev"));          // Para registrar las solicitudes HTTP
app.use(express.json());         // Para procesar JSON en las solicitudes

// Rutas
app.use("/", routes);

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor Express escuchando en http://localhost:${port}`);
});
