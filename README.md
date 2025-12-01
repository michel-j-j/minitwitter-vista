# Minitwitter Vista

Este proyecto es una aplicación de frontend construida con React para interactuar con una API de Minitwitter. Permite a los usuarios ver tweets, filtrar por usuario y crear nuevos tweets.

## Características

- **Feed de Tweets**: Visualiza un feed paginado con todos los tweets.
- **Lista de Usuarios**: Muestra una lista de todos los usuarios registrados.
- **Filtrado por Usuario**: Haz clic en un usuario para ver únicamente sus tweets.
- **Crear Tweet**: Un formulario para crear y publicar nuevos tweets.
- **Diseño Responsivo**: Interfaz estilizada con Tailwind CSS que se adapta a diferentes tamaños de pantalla.

---

## Requisitos Previos

Antes de empezar, asegúrate de tener lo siguiente instalado:
- [Node.js](https://nodejs.org/) (versión 14 o superior)
- `npm` (generalmente se instala con Node.js)

Además, este frontend requiere que el **servidor backend de Minitwitter** esté en ejecución y accesible en `http://localhost:8080`.

---

## Instalación y Puesta en Marcha

1.  **Clona el repositorio** (si aún no lo has hecho):
    ```sh
    git clone <URL-del-repositorio>
    cd minitwitter-vista
    ```

2.  **Instala las dependencias del proyecto**:
    ```sh
    npm install
    ```

3.  **Inicia la aplicación en modo de desarrollo**:
    Asegúrate de que tu servidor backend ya esté corriendo en `http://localhost:8080`.
    ```sh
    npm start
    ```
    Esto abrirá la aplicación en [http://localhost:3000](http://localhost:3000) en tu navegador. La página se recargará automáticamente si realizas cambios en el código.

---

## Scripts Disponibles

En el directorio del proyecto, puedes ejecutar los siguientes comandos:

### `npm start`

Ejecuta la aplicación en modo de desarrollo.

### `npm test`

Lanza el corredor de pruebas en modo interactivo.

### `npm build`

Construye la aplicación para producción en la carpeta `build`. Prepara tu aplicación para ser desplegada.

### `npm eject`

**Nota: ¡Esta es una operación de un solo sentido! Una vez que haces `eject`, no puedes volver atrás.**

Si no estás satisfecho con las herramientas de compilación y las opciones de configuración, puedes usar `eject` en cualquier momento. Este comando eliminará la única dependencia de compilación de tu proyecto (`react-scripts`) y copiará todos los archivos de configuración y las dependencias transitivas (webpack, Babel, ESLint, etc.) directamente en tu proyecto.
