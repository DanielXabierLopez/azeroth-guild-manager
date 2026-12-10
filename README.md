# Azeroth Guild Manager

## Descripción

Azeroth Guild Manager es una aplicación Full Stack inspirada en World of Warcraft que permite a los usuarios gestionar personajes, hermandades (guilds) y raids desde una plataforma centralizada.

El proyecto ha sido desarrollado como aplicación Full Stack utilizando React para el frontend, Express para el backend y MongoDB como base de datos. Incorpora autenticación mediante JWT, rutas protegidas, relaciones entre entidades y documentación de API con Swagger.

---

## Funcionalidades

### Usuarios

- Registro de usuarios
- Inicio de sesión
- Cierre de sesión
- Autenticación mediante JWT
- Rutas protegidas

### Personajes

- Crear personaje
- Consultar personajes
- Editar personaje
- Eliminar personaje
- Selección de raza, clase y especialización

### Guilds

- Crear guild
- Consultar guilds
- Editar guild
- Eliminar guild
- Unirse a una guild
- Abandonar una guild

### Raids

- Crear raid
- Consultar raids
- Editar raid
- Eliminar raid
- Asociar raids a guilds

### Dashboard

- Estadísticas de personajes
- Estadísticas de guilds
- Estadísticas de raids

### Documentación

- Swagger UI
- Endpoints documentados

---

## Tecnologías Utilizadas

### Frontend

- React
- React Router
- Axios
- CSS

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcrypt

### Herramientas

- Git
- GitHub
- Trello
- Swagger
- Render
- Vercel

---

## Arquitectura del Proyecto

\`\`\`
azeroth-guild-manager
│
├── backend
│   ├── src
│   ├── routes
│   ├── controllers
│   ├── middleware
│   ├── models
│   └── config
│
└── frontend
    ├── src
    ├── pages
    ├── components
    ├── services
    ├── context
    └── routes
\`\`\`

---

## Instalación

### Backend

\`\`\`bash
cd backend
npm install
npm run dev
\`\`\`

### Frontend

\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

---

## Variables de Entorno

Backend (.env)

\`\`\`
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
PORT=3000
\`\`\`

---

## Documentación de API

Swagger:

\`\`\`
/api-docs
\`\`\`

---

## Despliegue

### Frontend

Vercel

### Backend

Render

### Base de datos

MongoDB Atlas

---

## Autor

Daniel Xabier López

