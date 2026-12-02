const express = require('express');
const router = express.Router();


// Ruta para pedir los dos números
router.get('/operacion', (req, res) => {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ejercicio Matemático</title>
        <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
      </head>
      <body>
        <h1>Realiza un ejercicio matemático</h1>
        <form action="/rm" method="POST">
          <label for="numero1">Número 1:</label>
          <input type="number" name="numero1" id="numero1" required>
          <br>
          <label for="numero2">Número 2:</label>
          <input type="number" name="numero2" id="numero2" required>
          <br>
          <button type="submit">Calcular</button>
        </form>
      </body>
      </html>
    `;
    res.send(html);
});

// Ruta para procesar los números y realizar las operaciones
router.post('/rm', (req, res) => {
    const { numero1, numero2 } = req.body;
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    // Realizamos las operaciones
    const suma = num1 + num2;
    const resta = num1 - num2;
    const multiplicacion = num1 * num2;
    const division = num2 !== 0 ? num1 / num2 : "No se puede dividir por cero";

    // Mostramos los resultados
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultados</title>
        <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
      </head>
      <body>
        <h1>Resultados del ejercicio</h1>
        <p><strong>Suma:</strong> ${suma}</p>
        <p><strong>Resta:</strong> ${resta}</p>
        <p><strong>Multiplicación:</strong> ${multiplicacion}</p>
        <p><strong>División:</strong> ${division}</p>
        <br>
        <a href="/">Volver a inicio</a>
      </body>
      </html>
    `;
    res.send(html);
});

module.exports = router;
