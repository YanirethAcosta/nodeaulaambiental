const express = require('express');
const router = express.Router();

router.get('/comparar', (req, res) => {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Comparar Números</title>
        <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
      </head>
      <body>
        <h1>Compara dos números</h1>
        <form action="/comparar" method="POST">
          <label for="numero1">Número 1:</label>
          <input type="number" name="numero1" id="numero1" required>
          <br>
          <label for="numero2">Número 2:</label>
          <input type="number" name="numero2" id="numero2" required>
          <br>
          <button type="submit">Comparar</button>
        </form>
      </body>
      </html>
    `;
    res.send(html);
});

router.post('/comparar', (req, res) => {
    const { numero1, numero2 } = req.body;
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    let resultado;
    
    // Condicional simple para comparar los dos números
    if (num1 > num2) {
        resultado = `El número 1 (${num1}) es mayor que el número 2 (${num2}).`;
    } else if (num1 < num2) {
        resultado = `El número 2 (${num2}) es mayor que el número 1 (${num1}).`;
    } else {
        resultado = `Ambos números son iguales.`;
    }

    // Mostrar el resultado
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultado Comparación</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <h1>Resultado de la Comparación</h1>
        <p>${resultado}</p>
        <a href="/comparar">Volver a comparar</a>
      </body>
      </html>
    `;
    res.send(html);
});

router.get('/verificar', (req, res) => {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Verificar Número</title>
        <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
      </head>
      <body>
        <h1>Verifica si un número es positivo, negativo o cero</h1>
        <form action="/verificar" method="POST">
          <label for="numero">Número:</label>
          <input type="number" name="numero" id="numero" required>
          <br>
          <button type="submit">Verificar</button>
        </form>
      </body>
      </html>
    `;
    res.send(html);
});

router.post('/verificar', (req, res) => {
    const { numero } = req.body;
    const num = parseFloat(numero);
    
    let resultado;

    // Condicional anidado para verificar si el número es positivo, negativo o cero
    if (num > 0) {
        resultado = `El número ${num} es positivo.`;
    } else {
        if (num < 0) {
            resultado = `El número ${num} es negativo.`;
        } else {
            resultado = `El número es cero.`;
        }
    }

    // Mostrar el resultado
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultado Verificación</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <h1>Resultado de la Verificación</h1>
        <p>${resultado}</p>
        <a href="/verificar">Volver a verificar</a>
      </body>
      </html>
    `;
    res.send(html);
});

router.get('/diferencia', (req, res) => {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Comparar Diferencia</title>
        <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
      </head>
      <body>
        <h1>Comparar la diferencia entre dos números</h1>
        <form action="/comparar-diferencia" method="POST">
          <label for="numero1">Número 1:</label>
          <input type="number" name="numero1" id="numero1" required>
          <br>
          <label for="numero2">Número 2:</label>
          <input type="number" name="numero2" id="numero2" required>
          <br>
          <button type="submit">Comparar</button>
        </form>
      </body>
      </html>
    `;
    res.send(html);
});

router.post('/comparar-diferencia', (req, res) => {
    const { numero1, numero2 } = req.body;
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    let resultado;

    // Condicional simple para verificar si los números son iguales
    if (num1 === num2) {
        resultado = `Los números son iguales.`;
    } else {
        // Condicional anidado para determinar cuál es mayor
        if (num1 > num2) {
            resultado = `El número 1 (${num1}) es mayor que el número 2 (${num2}).`;
        } else {
            resultado = `El número 2 (${num2}) es mayor que el número 1 (${num1}).`;
        }

        // Verificar si la diferencia es mayor que 10
        const diferencia = Math.abs(num1 - num2);
        if (diferencia > 10) {
            resultado += ` Además, la diferencia entre los números es mayor que 10 (${diferencia}).`;
        }
    }

    // Mostrar el resultado
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultado Comparación</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <h1>Resultado de la Comparación</h1>
        <p>${resultado}</p>
        <a href="/diferencia">Volver a comparar</a>
      </body>
      </html>
    `;
    res.send(html);
});


module.exports = router;