const express = require('express');
const router = express.Router();

router.get('/diasemana', (req, res) => {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Determinar Día de la Semana</title>
        <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
      </head>
      <body>
        <h1>Ingresa un número del 1 al 7 para obtener el día de la semana</h1>
        <form action="/diasemana" method="POST">
          <label for="numero">Número (1-7):</label>
          <input type="number" name="numero" id="numero" min="1" max="7" required>
          <br>
          <button type="submit">Ver Día</button>
        </form>
      </body>
      </html>
    `;
    res.send(html);
});

router.post('/diasemana', (req, res) => {
    const { numero } = req.body;
    const num = parseInt(numero);

    let dia;

    // Usamos el switch para determinar el día
    switch (num) {
        case 1:
            dia = "Lunes";
            break;
        case 2:
            dia = "Martes";
            break;
        case 3:
            dia = "Miércoles";
            break;
        case 4:
            dia = "Jueves";
            break;
        case 5:
            dia = "Viernes";
            break;
        case 6:
            dia = "Sábado";
            break;
        case 7:
            dia = "Domingo";
            break;
        default:
            dia = "Número inválido. Debes ingresar un número entre 1 y 7.";
            break;
    }

    // Mostrar el resultado
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultado Día de la Semana</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <h1>Resultado</h1>
        <p>${dia}</p>
        <a href="/diasemana">Volver a ingresar otro número</a>
      </body>
      </html>
    `;
    res.send(html);
});

router.get('/verificarnumero', (req, res) => {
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
        <h1>Ingresa un número para verificar si es positivo, negativo o cero, y si es par o impar</h1>
        <form action="/verificarnumero" method="POST">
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

router.post('/verificarnumero', (req, res) => {
    const { numero } = req.body;
    const num = parseInt(numero);

    let resultado;

    // Usamos switch para verificar si el número es positivo, negativo o cero
    switch (true) {
        case num > 0:
            resultado = `${num} es un número positivo.`;
            // Condicional anidado para verificar si es par o impar
            resultado += (num % 2 === 0) ? " Además, es un número par." : " Además, es un número impar.";
            break;
        case num < 0:
            resultado = `${num} es un número negativo.`;
            // Condicional anidado para verificar si es par o impar
            resultado += (num % 2 === 0) ? " Además, es un número par." : " Además, es un número impar.";
            break;
        case num === 0:
            resultado = "El número es cero. El cero no es ni positivo ni negativo.";
            break;
        default:
            resultado = "Por favor, ingresa un número válido.";
            break;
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
        <h1>Resultado</h1>
        <p>${resultado}</p>
        <a href="/verificarnumero">Volver a ingresar otro número</a>
      </body>
      </html>
    `;
    res.send(html);
});

router.get('/operaciones', (req, res) => {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Operaciones Matemáticas</title>
        <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
      </head>
      <body>
        <h1>Ingresa dos números y una operación</h1>
        <form action="/operaciones" method="POST">
          <label for="numero1">Número 1:</label>
          <input type="number" name="numero1" id="numero1" required>
          <br>
          <label for="numero2">Número 2:</label>
          <input type="number" name="numero2" id="numero2" required>
          <br>
          <label for="operacion">Operación (suma, resta, multiplicación, división):</label>
          <input type="text" name="operacion" id="operacion" required>
          <br>
          <button type="submit">Calcular</button>
        </form>
      </body>
      </html>
    `;
    res.send(html);
});

router.post('/operaciones', (req, res) => {
    const { numero1, numero2, operacion } = req.body;
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);
    
    let resultado;

    // Usamos switch para elegir la operación
    switch (operacion.toLowerCase()) {
        case "suma":
            resultado = num1 + num2;
            break;
        case "resta":
            resultado = num1 - num2;
            break;
        case "multiplicación":
            resultado = num1 * num2;
            break;
        case "división":
            resultado = num2 !== 0 ? num1 / num2 : "No se puede dividir por cero.";
            break;
        default:
            resultado = "Operación no válida. Ingresa suma, resta, multiplicación o división.";
            break;
    }

    // Mostrar el resultado
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultado Operación</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <h1>Resultado de la Operación</h1>
        <p>${resultado}</p>
        <a href="/operaciones">Volver a hacer otra operación</a>
      </body>
      </html>
    `;
    res.send(html);
});


module.exports = router;