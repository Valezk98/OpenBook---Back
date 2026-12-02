# OpenBook - Backend

API REST de OpenBook, construida con Express y MongoDB.

## Requisitos

- Node.js 20 o superior
- Una base de datos MongoDB

## Configuración

Copiá `.env.example` a `.env` y completá las variables:

- `MONGO_DB`: URI de conexión a MongoDB.
- `JWT_SECRET`: secreto usado para firmar los tokens.
- `PORT`: opcional, por defecto `4000`.

## Ejecución

```bash
npm install
npm start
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
