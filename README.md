# Memoria del Proyecto ReViews - Ingeniería Web 2025/26

## 1. URL de Despliegue

La aplicación se encuentra desplegada y operativa en la nube:

*   **Frontend (Aplicación Web):** [https://reviews-lemon.vercel.app/](https://reviews-lemon.vercel.app/)
*   **Backend (API):** [https://reviews-07l1.onrender.com](https://reviews-07l1.onrender.com)
*   **Repositorio de Código:** [https://github.com/j3sus9/examenWeb.git](https://github.com/j3sus9/examenWeb.git)

## 2. Tecnologías Utilizadas

### Frontend
*   **React & Vite:** Biblioteca principal y build tool.
*   **Axios:** Cliente HTTP.
*   **React-Leaflet:** Mapas interactivos.
*   **@react-oauth/google:** Autenticación con Google.

### Backend
*   **Node.js & Express:** Servidor y API REST.
*   **Mongoose:** ODM para MongoDB.

### Base de Datos
*   **MongoDB Atlas:** Base de datos NoSQL en la nube.

### Servicios Externos
*   **Google Identity Services:** Autenticación OAuth 2.0.
*   **Nominatim (OpenStreetMap):** Geocoding y búsqueda.
*   **Cloudinary:** Almacenamiento de imágenes.

### Infraestructura
*   **Vercel:** Frontend.
*   **Render:** Backend.

## 3. Instrucciones de Instalación y Despliegue

### Requisitos Previos
*   Node.js (v16+)
*   Git

### Instalación

1.  Clonar el repositorio:
    ```bash
    git clone https://github.com/j3sus9/examenWeb.git
    cd examenWeb
    ```

2.  Instalar dependencias del Backend:
    ```bash
    cd backend
    npm install
    ```

3.  Instalar dependencias del Frontend:
    ```bash
    cd ../frontend
    npm install
    ```

### Configuración de Entorno (.env)

Crea un archivo `.env` en la carpeta `frontend` y otro en `backend` con las siguientes variables (solicitar credenciales al autor si es necesario):

**Frontend (.env):**
```env
VITE_CLOUDINARY_CLOUD_NAME = dolvo0vvq
VITE_CLOUDINARY_UPLOAD_PRESET = dolvo0vvq
VITE_API_URL = http://localhost:5000
```

**Backend (.env):**
```env
MONGO_URI=mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>.mongodb.net/
PORT=5000
```

### Ejecución

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run dev
```

## 4. Funcionalidad Implementada

*   **Identificación (OAuth):** Login obligatorio con Google.
*   **Creación de Reseñas y Geocoding:** Conversión automática de dirección a coordenadas con Nominatim.
*   **Gestión de Imágenes:** Subida a Cloudinary.
*   **Auditoría de Tokens:** Almacenamiento de datos del autor y token original.
*   **Visualización y Mapas:** Listado, detalle y mapa interactivo con Leaflet.

## 5. Problemas y Limitaciones

*   **Cold Start:** El backend en Render (plan gratuito) puede tardar unos segundos en arrancar tras inactividad.
*   **API Nominatim:** Dependencia de la disponibilidad de la API pública de OpenStreetMap.

---
*Proyecto realizado para la asignatura de Ingeniería Web.*
