# GA7-220501096-AA5-EV01

 Servicio web minimalista de registro e inicio de sesión con Node.js y Express.

 ## Requisitos
 - Node.js 16+ (recomendado 18+)
 - npm

 ## Instalación
 1. Instalar dependencias:
    ```bash
    npm install
    ```

 ## Ejecución
 - Modo desarrollo (recarga automática con nodemon):
   ```bash
   npm run dev
   ```
 - Modo producción:
   ```bash
   npm start
   ```
 - El servidor inicia en `http://localhost:3000` por defecto.

 ## Endpoints
 - POST `/register`
   - Body JSON:
     ```json
     { "usuario": "miusuario", "contrasena": "secreto" }
     ```
   - Respuestas:
     - 201: `{ ok: true, mensaje: "Registro exitoso" }`
     - 409 si el usuario ya existe
     - 400 si falta algún campo

 - POST `/login`
   - Body JSON:
     ```json
     { "usuario": "miusuario", "contrasena": "secreto" }
     ```
   - Respuestas:
     - 200: `{ ok: true, mensaje: "Autenticación satisfactoria" }`
     - 401: `{ ok: false, mensaje: "Error en la autenticación" }`
     - 400 si falta algún campo

 - GET `/health`
   - Verifica el estado del servicio. Responde `{ status: "ok" }`.

 ## Ejemplos de prueba (PowerShell en Windows)
 - Registro:
   ```powershell
   Invoke-RestMethod -Method Post -Uri http://localhost:3000/register -ContentType 'application/json' -Body '{"usuario":"ana","contrasena":"123456"}'
   ```
 - Login correcto:
   ```powershell
   Invoke-RestMethod -Method Post -Uri http://localhost:3000/login -ContentType 'application/json' -Body '{"usuario":"ana","contrasena":"123456"}'
   ```
 - Login incorrecto:
   ```powershell
   Invoke-RestMethod -Method Post -Uri http://localhost:3000/login -ContentType 'application/json' -Body '{"usuario":"ana","contrasena":"wrong"}'
   ```
