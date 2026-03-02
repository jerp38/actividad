const express = require("express");
const cors = require("cors");

// IMPORTAR MIDDLEWARES
const verificarToken = require("./middlewares/verifyToken");
const soloRol = require("./middlewares/verifyRole");

const app = express();

app.use(cors());
app.use(express.json());

// Ruta pública accesible sin autenticación
app.get('/', (req, res) => {
  res.send('Bienvenido a la API pública');
});

// Ruta solo accesible por usuarios con rol "admin"
app.get('/admin', verificarToken, soloRol('admin'), (req, res) => {
  res.send(`Hola ${req.usuario.usuario}, tienes acceso como ADMIN`);
});

// Ruta solo accesible por usuarios con rol "estudiante"
app.get('/estudiante', verificarToken, soloRol('estudiante'), (req, res) => {
  res.send(`Hola ${req.usuario.usuario}, tienes acceso como ESTUDIANTE`);
});

// Ruta accesible por cualquier usuario autenticado, sin importar el rol
app.get('/perfil', verificarToken, (req, res) => {
  res.send(`Hola ${req.usuario.usuario}, tu rol es ${req.usuario.rol}`);
});


app.use("/api", require("./routes/auth.routes"));

module.exports = app;