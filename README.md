Cinema API - Frontend de Demostración
Este proyecto es una interfaz web moderna diseñada para consumir y visualizar los recursos de la Cinema API. Su objetivo principal es servir como prueba de concepto para demostrar cómo el cliente interactúa con los diversos endpoints de una API REST de cine.

🚀 Funcionalidades Implementadas
Autenticación de Usuarios: Sistema de login que consume un endpoint de autenticación y almacena un JWT (JSON Web Token) en localStorage.

Gestión de Cartelera: Visualización dinámica de películas obtenidas desde el backend, incluyendo manejo de descripciones largas con funciones de "Ver más/Ver menos".

Filtro Dinámico de Horarios: Sistema de navegación que transfiere el ID de la película mediante parámetros de URL (?movieId=ID) para consultar funciones específicas.

Panel de Administración: Interfaz protegida por roles que permite a los administradores crear nuevos horarios para las películas.

Persistencia de Navegación: Uso de sessionStorage y eventos pageshow para garantizar que los datos de la película no se pierdan al usar los botones de navegación del navegador.

🛠️ Tecnologías Utilizadas
HTML5 & JavaScript (ES6+): Lógica de cliente y manipulación del DOM.

Tailwind CSS: Framework de utilidades para un diseño responsivo y oscuro (dark mode).

Fetch API: Para realizar peticiones asíncronas a los servicios REST.

📂 Estructura del Proyecto
index.html: Punto de entrada y sistema de Login.

movies.html: Galería principal de películas disponibles.

showtimes.html: Visualización y gestión de horarios por película.

booking.html: Interfaz para la selección de asientos y reserva.

⚙️ Configuración y Uso
Requisitos previos: Asegúrate de tener el backend de la Cinema API corriendo en http://localhost:3000.

Ejecución:

Puedes abrir los archivos directamente en el navegador.

Se recomienda el uso de la extensión Live Server en VS Code para manejar correctamente las rutas y el historial.

Flujo de Usuario:

Inicia sesión con tus credenciales para obtener el token.

Navega por la cartelera y selecciona una película para ver sus horarios.

Si tienes rol de administrador, utiliza el panel superior en la sección de horarios para añadir nuevas funciones.

🚀 Instalación y Uso
Clona el repositorio:

Bash

git clone https://github.com/tu-usuario/nombre-del-repo.git
Configura el Backend: Asegúrate de que tu Cinema API esté corriendo en http://localhost:3000.

Ejecuta el proyecto: Abre index.html en tu navegador (se recomienda usar la extensión Live Server en VS Code).

Método,Endpoint,Descripción
GET,/api/movies,Obtiene todas las películas.
GET,/api/showtimes/movie/:id,Obtiene los horarios de una película específica.
POST,/api/showtimes,Crea una nueva función (Requiere Token Admin).