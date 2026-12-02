const express = require('express');
const router = express.Router();

router.get('/mientras', (req, res) => {
    const html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Sumar Números</title>
      <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
    </head>
    <body>
      <h1>Ingresa números para sumar. Ingresa 0 para terminar.</h1>
      <form action="/mientras" method="POST">
        <label for="numero">Número:</label>
        <input type="number" name="numero" id="numero" required>
        <br>
        <button type="submit">Agregar número</button>
      </form>
    </body>
    </html>
  `;
  res.send(html);
});

router.post('/mientras', (req, res) => {
    let suma = 0;
    let numerosIngresados = [];
    
    // Recoger el número ingresado desde el formulario
    let num = parseInt(req.body.numero);
    
    // Usamos un ciclo while para seguir sumando hasta que el número sea 0
    while (num !== 0) {
        // Verificar que el número sea válido antes de agregarlo
        if (!isNaN(num)) {
            suma += num; // Sumar el número
            numerosIngresados.push(num); // Guardar el número ingresado
        } else {
            // Si no es un número válido, mostramos un mensaje de error
            res.send('<h1>Error: El valor ingresado no es un número válido.</h1>');
            return;
        }
        
        // De nuevo pedimos un número. Para este ejemplo, podrías hacerlo de manera diferente.
        num = parseInt(req.body.numero); // Volver a pedir el siguiente número
    }

    // Mostrar el resultado de la suma
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultado Suma</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <h1>Resultado de la suma</h1>
        <p>Los números ingresados son: ${numerosIngresados.join(", ")}</p>
        <p>La suma total es: ${suma}</p>
        <a href="/mientras">Volver a ingresar números</a>
      </body>
      </html>
    `;
    res.send(html);
});

router.get('/sumar-numeros-positivos', (req, res) => {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Sumar Números Positivos</title>
        <link rel="stylesheet" href="/styles.css"> <!-- Estilo -->
      </head>
      <body>
        <h1>Ingresa números positivos para sumar. Ingresa 0 para terminar.</h1>
        <form action="/sumar-numeros-positivos" method="POST">
          <label for="numero">Número:</label>
          <input type="number" name="numero" id="numero" required>
          <br>
          <button type="submit">Agregar número</button>
        </form>
      </body>
      </html>
    `;
    res.send(html);
});

router.post('/sumar-numeros-positivos', (req, res) => {
    let suma = 0;
    let numerosIngresados = [];
    
    // Recoger el número ingresado
    let num = parseInt(req.body.numero);

    // Validar que el número ingresado sea un número
    if (isNaN(num)) {
        return res.send('<h1>Error: El valor ingresado no es un número válido.</h1>');
    }

    // Usamos un ciclo while para seguir pidiendo números hasta que ingrese un número negativo
    while (num !== 0) {
        if (num > 0) {
            suma += num; // Sumar el número positivo
            numerosIngresados.push(num); // Guardar el número positivo
        } else {
            // Si el número es negativo, detenemos el ciclo
            numerosIngresados.push(num); // Guardar el número negativo ingresado
            break; // Romper el ciclo si se ingresa un número negativo
        }
        
        // Solicitar el siguiente número (se obtiene del formulario en cada submit)
        num = parseInt(req.body.numero);
    }

    // Mostrar el resultado
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultado Suma</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <h1>Resultado de la suma de números positivos</h1>
        <p>Los números ingresados son: ${numerosIngresados.join(", ")}</p>
        <p>La suma total de números positivos es: ${suma}</p>
        <p>El ciclo se detuvo debido a que se ingresó un número negativo.</p>
        <a href="/sumar-numeros-positivos">Volver a ingresar números</a>
      </body>
      </html>
    `;
    res.send(html);
});


module.exports = router;