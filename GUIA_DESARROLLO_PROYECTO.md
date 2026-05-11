# GUÍA TÉCNICA DE DESARROLLO: PROYECTO 1 - REPLICACIÓN EN ANGULAR

Este documento detalla el proceso paso a paso seguido para migrar y replicar el **Proyecto 1** desde una arquitectura vanilla (HTML/JS) hacia un ecosistema moderno utilizando **Angular** para el frontend y **Node.js** para el backend.

---

## 1. Pila Tecnológica
*   **Frontend**: Angular (v18+) - Componentes Standalone.
*   **Backend**: Node.js con Express.js.
*   **Base de Datos**: MySQL 9.6.
*   **Estilos**: CSS3 Premium con Glassmorphism y Google Fonts (Outfit/Inter).
*   **Autenticación**: JWT (JSON Web Tokens) y Middleware de seguridad.

---

## 2. Paso a Paso del Desarrollo

### Paso 1: Inicialización del Entorno
Se creó un nuevo espacio de trabajo y se inicializó el proyecto Angular con las mejores prácticas:
```bash
npx -y @angular/cli@latest new proyecto1-angular --routing true --style css --standalone true
```
*   **Ajuste Crítico**: Se instaló `zone.js` y se importó en `main.ts` para habilitar la detección de cambios clásica de Angular.

### Paso 2: Sistema de Diseño (UI/UX)
Se definió un sistema de diseño "Premium" en `src/styles.css`:
*   **Glassmorphism**: Uso de `backdrop-filter: blur()` y fondos semi-transparentes para un look moderno.
*   **Tipografía**: Integración de la fuente *Outfit* desde Google Fonts.
*   **Variables CSS**: Centralización de colores (Primary: #6366f1, Dark BG: #0f172a).

### Paso 3: Integración y Migración del Backend
Para centralizar el desarrollo, se migró la carpeta `backend` del proyecto original al nuevo repositorio:
*   Se habilitó **CORS** manualmente en `server.js` para permitir peticiones desde el puerto 4200 (Angular).
*   Se ajustó el middleware de autenticación para que aceptara el token tanto en **Cookies** como en el encabezado **Authorization (Bearer)**.
*   Se modificó la ruta de Login para que devolviera el token JWT en formato JSON.

### Paso 4: Servicios de Comunicación (Data-as-a-Service)
Se crearon servicios especializados en `src/app/services/`:
*   **`AuthService`**: Gestiona el login, registro y almacenamiento del token en `localStorage`.
*   **`ProductService`**: Implementa el CRUD completo (Get, Post, Put, Delete) hacia la API de productos.
*   **`ClientService`**: Recupera el listado de clientes externos para el Dashboard.

### Paso 5: Desarrollo de Componentes Standalone
Se implementaron 5 componentes principales:
1.  **Login**: Interfaz limpia con validación de credenciales.
2.  **Register**: Formulario detallado sincronizado con los campos de la tabla `tb_usuarios` (Cédula, Nacimiento, etc.).
3.  **Dashboard**: Panel central que consume estadísticas reales (total de clientes y productos).
4.  **ProductList**: Catálogo interactivo con búsqueda, filtros por categoría y gestión de inventario.
5.  **Sidebar**: Menú lateral persistente para navegación fluida.

---

## 3. Conexión con la Base de Datos
El proyecto está conectado a MySQL mediante un Pool de conexiones definido en `backend/config/db.js`.

**Configuración en `.env`:**
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=Daniel142417$
DB_NAME=db_distribucionmercancia_angular
DB_PORT=3306
```

**Tablas Principales:**
*   `tb_usuarios`: Almacena las cuentas con contraseñas encriptadas mediante `bcryptjs`.
*   `tb_productos`: Gestiona el inventario, precios y estados.

---

## 4. Funcionamiento del Sistema
1.  **Autenticación**: El usuario se registra o inicia sesión. El servidor genera un JWT que se guarda en el navegador.
2.  **Navegación**: El Sidebar permite cambiar entre módulos. Si el usuario no tiene token, es redirigido automáticamente al Login (Guardia de seguridad).
3.  **Gestión de Datos**: Al entrar en "Productos", Angular pide los datos al Backend inyectando el token en los *Headers*. El Backend valida el token, consulta MySQL y devuelve los JSON.
4.  **Operaciones CRUD**: Al crear o editar un producto, se abre un modal que envía los cambios al servidor, actualizando la base de datos instantáneamente.

---

## 5. Instrucciones de Ejecución
Para poner en marcha el proyecto completo:

1.  **Iniciar Backend**:
    ```bash
    cd backend
    npm start
    ```
2.  **Iniciar Frontend**:
    ```bash
    npm start
    ```
3. Acceder a `http://localhost:4200`.

---

## 6. Comparativa Tecnológica: Angular vs React vs Java

Es importante entender por qué elegimos Angular para este proyecto y en qué se diferencia de otras opciones populares:

### A. Angular vs React
*   **Naturaleza**: **Angular** es un *Framework* completo ("Baterías incluidas"), lo que significa que ya trae herramientas oficiales para rutas, formularios y peticiones HTTP. **React** es una *Librería* enfocada solo en la vista, por lo que requiere instalar paquetes de terceros para casi todo.
*   **Lenguaje**: Angular usa **TypeScript** de forma obligatoria y estricta, lo que ayuda a evitar errores en proyectos grandes. React usa JavaScript/JSX (aunque soporta TS opcionalmente).
*   **Curva de Aprendizaje**: Angular tiene una curva más pronunciada porque es más grande y complejo, pero a largo plazo ofrece una estructura más organizada y mantenible para equipos de desarrollo.

### B. Angular vs Java (Spring Boot)
*   **Propósito**: Esta es la diferencia más grande. **Angular** corre en el **Navegador** del usuario (Frontend). **Java** (normalmente con Spring Boot) corre en el **Servidor** (Backend).
*   **Ejecución**: Angular se encarga de que la interfaz se vea bien, las animaciones y la experiencia de usuario. Java se encarga de la lógica pesada, la seguridad profunda de los datos y la persistencia en bases de datos masivas.
*   **Complemento**: No suelen ser competencia, sino aliados. Es muy común ver arquitecturas empresariales donde el **Frontend es Angular** y el **Backend es Java**.

### ¿Por qué elegimos Angular para este proyecto?
Elegimos Angular porque buscábamos una arquitectura **robusta, escalable y con una estructura clara** que permitiera replicar un sistema de gestión empresarial de forma profesional, garantizando que el código sea fácil de entender y extender en el futuro.
