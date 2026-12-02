const express = require('express');
const router = express.Router();

const usuarios = {
    'cliente': '12345',
    'admin': '67890'
};

// Ruta para mostrar el formulario de login
router.get('/', (req, res) => {
    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ingreso sistema ADSO</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }

          h1 {
            text-align: center;
            color: #333;
          }

          form {
            background-color: #fff;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            width: 300px;
            text-align: center;
          }

          label {
            font-size: 16px;
            display: block;
            margin-bottom: 8px;
            text-align: left;
          }

          input[type="text"],
          input[type="password"] {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            border-radius: 4px;
            border: 1px solid #ddd;
            box-sizing: border-box;
          }

          button {
            background-color: #4CAF50;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            width: 100%;
            font-size: 16px;
          }

          button:hover {
            background-color: #45a049;
          }

          p {
            color: red;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <h1>Ingreso sistema ADSO</h1>
        <form action="/login" method="POST">
          <label for="username">Usuario:</label>
          <input type="text" name="username" id="username" required>
          <br>
          <label for="password">Contraseña:</label>
          <input type="password" name="password" id="password" required>
          <br>
          <button type="submit">Entrar</button>
        </form>
      </body>
      </html>
    `;
    res.send(html);
});

// Ruta para validar el login
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Verificamos si el usuario y la contraseña coinciden
    if (usuarios[username] && usuarios[username] === password) {
        // Si es correcto, redirigimos al dashboard
        const html = `
          <!DOCTYPE html>
          <html lang="es">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Dashboard</title>
          </head>
          <body>
            <h1>Bienvenido, ${username}!</h1>
            <p>Has iniciado sesión correctamente.</p>
          </body>
          </html>
        `;
        res.send(html);
    } else {
        // Si es incorrecto, volvemos a mostrar el login con un mensaje de error
        const html = `
          <!DOCTYPE html>
          <html lang="es">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Login</title>
          </head>
          <body>
            <h1>Login</h1>
            <p style="color: red;">Usuario o contraseña incorrectos</p>
            <form action="/login" method="POST">
              <label for="username">Usuario:</label>
              <input type="text" name="username" id="username" required>
              <br>
              <label for="password">Contraseña:</label>
              <input type="password" name="password" id="password" required>
              <br>
              <button type="submit">Entrar</button>
            </form>
          </body>
          </html>
        `;
        res.send(html);
    }
});

module.exports = router;
