const express = require('express');
const app = express();
const path = require('path');
const rutalogin = require('./rutas/MostrarRutas');
const rutamatematica = require('./rutas/MatematicasRutas');
const rutacondicional = require('./rutas/CondicionalesRutas');
const rutasegun = require('./rutas/SegunRutas');
const rutamientra = require('./rutas/MientrasRutas');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', rutalogin);
app.use('/', rutamatematica);
app.use('/', rutacondicional);
app.use('/', rutasegun);
app.use('/', rutamientra);
// Iniciar el servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
  });