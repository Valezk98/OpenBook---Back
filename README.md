# OpenBook - Backend

API REST de OpenBook, construida con Express y MongoDB.

# Health check

https://obnodoback.onrender.com/api/health

## Requisitos

- Node.js 20 o superior
- Una base de datos MongoDB

## Configuración

Copiá `.env.example` a `.env` y completá las variables:

- `MONGO_DB`: URI de conexión a MongoDB.
- `JWT_SECRET`: secreto usado para firmar los tokens.
- `PORT`: opcional, por defecto `4000`.
- `FRONTEND_URL`: origen(es) permitidos por CORS, separados por coma (ej: `https://app-openbook.netlify.app,http://localhost:5173`).

## Ejecución

```bash
npm install
npm run server
```

Para desarrollo con recarga automática:

```bash
npm run dev
```

## Rutas

- `/api/auth`
- `/api/books`
- `/api/users`
- `/api/admin`

## IA 

Estuvo presente, bug fixes, sugerencias de estilos, errores de sintaxis y lógica (evitando que llegue al burnout basicamente), nada generado al azar

## Que quedó fuera

Capas de servicio y repositorio desde el comienzo, por los tiempos tuve que omitir algunas cosas que despues de una revisión de proyectos anteriores no me parecieron vitales para este.
