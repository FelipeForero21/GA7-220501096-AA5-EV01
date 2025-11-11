// Servidor Express con endpoints de registro e inicio de sesión
// Nota: Para simplificar, se usa "bcryptjs" para el hash de contraseñas

const express = require('express');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const users = new Map();

function validarCredenciales(body) {
  // Campos esperados: "usuario" y "contrasena" (sin eñe para evitar problemas de encoding en clientes)
  if (!body || typeof body !== 'object') return 'Cuerpo inválido';
  const { usuario, contrasena } = body;
  if (typeof usuario !== 'string' || usuario.trim() === '') return 'El campo "usuario" es obligatorio';
  if (typeof contrasena !== 'string' || contrasena.trim() === '') return 'El campo "contrasena" es obligatorio';
  return null;
}

// Endpoint: Registro de usuario
// POST /register
// Body JSON: { "usuario": "miusuario", "contrasena": "secreto" }
app.post('/register', async (req, res) => {
  try {
    const error = validarCredenciales(req.body);
    if (error) return res.status(400).json({ ok: false, mensaje: error });

    const { usuario, contrasena } = req.body;
    const username = usuario.trim().toLowerCase();

    // Verificar si el usuario ya existe
    if (users.has(username)) {
      return res.status(409).json({ ok: false, mensaje: 'El usuario ya existe' });
    }

    // Generar hash seguro de la contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(contrasena, salt);

    // Guardar usuario en memoria
    users.set(username, { passwordHash });

    return res.status(201).json({ ok: true, mensaje: 'Registro exitoso' });
  } catch (e) {
    // Manejo genérico de errores del servidor
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
});

// Endpoint: Inicio de sesión
// POST /login
// Body JSON: { "usuario": "miusuario", "contrasena": "secreto" }
app.post('/login', async (req, res) => {
  try {
    const error = validarCredenciales(req.body);
    if (error) return res.status(400).json({ ok: false, mensaje: error });

    const { usuario, contrasena } = req.body;
    const username = usuario.trim().toLowerCase();

    // Buscar usuario registrado
    const record = users.get(username);
    if (!record) {
      return res.status(401).json({ ok: false, mensaje: 'Error en la autenticación' });
    }

    // Comparar la contraseña enviada con el hash almacenado
    const coincide = await bcrypt.compare(contrasena, record.passwordHash);
    if (!coincide) {
      return res.status(401).json({ ok: false, mensaje: 'Error en la autenticación' });
    }

    // Autenticación correcta
    return res.status(200).json({ ok: true, mensaje: 'Autenticación satisfactoria' });
  } catch (e) {
    // Manejo genérico de errores del servidor
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
});

// Endpoint opcional: verificación de estado del servicio
app.get('/health', (req, res) => {
  return res.json({ status: 'ok' });
});

// Iniciar servidor HTTP
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
