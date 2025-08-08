Prueba Técnica - Godoy Cordoba
Este proyecto es una aplicación web que consume datos de dos APIs públicas (Cat Facts y Giphy) y los muestra en una interfaz web limpia y funcional. La aplicación también gestiona un historial de búsquedas a través de un backend propio.

Tecnologias
Backend: .NET 9.0 (ASP.NET Core Web API)

        - https://dotnet.microsoft.com/es-es/download

Frontend: React

Base de Datos: SQL Server configurado para usar una base de datos local.

Autenticación: JSON Web Tokens (JWT)

Estilos: CSS puro

Gestión de Dependencias: NuGet (para .NET) y npm/Yarn (para React)

Características
Backend API:

GET /api/fact: Obtiene un dato aleatorio de Cat Fact API.

GET /api/gif?query=...: Busca un GIF en Giphy API usando las primeras 3 palabras del dato de gato.

GET /api/history: Retorna el historial de búsquedas realizadas (dato completo, palabras clave, URL del GIF, fecha).

Autenticación JWT: Todos los endpoints de la API (excepto el de token) están protegidos y solicitan un token JWT válido.

Persistencia de Datos: Almacena cada búsqueda en la base de datos.

Frontend (React):

Interfaz con dos pestañas: "Resultado Actual" y "Historial".

Pestaña "Resultado Actual": Muestra el GIF a la izquierda y el dato de gato a la derecha, centrado verticalmente. Incluye un botón para refrescar solo el GIF sin cambiar el texto original.

Pestaña "Historial": Muestra una tabla con la fecha, el dato completo, las palabras clave y la URL del GIF de todas las búsquedas previas.

Consumo de Token: El frontend obtiene un token JWT automáticamente al cargar y lo usa en todas las llamadas a la API protegida.

Requisitos Previos

.NET SDK 8 o superior

Node.js (LTS version, 18.x o 20.x)

npm (versión npm utilizada: 11.5.2)

Configuración e Instalación

Backend

1. Clonar el Repositorio
   git clone https://github.com/emilio268/PruebaTecnicaBackEnd
   cd PruebaTecnicaGodoy/PruebaTecnica

2. Configuración del Backend (.NET)
   Entrar a la ruta del proyecto

cd PruebaTecnicaGodoy/PruebaTecnica

A. Instalación de Paquetes NuGet

dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
dotnet add package System.IdentityModel.Tokens.Jwt
dotnet add package Microsoft.Extensions.Configuration.Binder # Generalmente ya incluido
dotnet tool install --global dotnet-ef # Herramientas de EF Core para migraciones

B. Configuración de la Base de Datos y APIs Sensibles

appsettings.json: Abre el archivo /PruebaTecnica/appsettings.json y verifica las siguientes secciones:

{
"ConnectionStrings": {
"DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=PruebaTecnica;Trusted_Connection=True;MultipleActiveResultSets=true"
},
"Jwt": {
"Key": "SecretKeyPruebaTecnicaGodoyCordoba08082025",
"Issuer": "localhost",
"Audience": "PruebaTecnica"
},
"Giphy": {
"ApiKey": "voaNIOg1u7ONPbckzWK71C48YqCOkhVP"
}
}

DefaultConnection: configurar la cadena de conexión a SQL Server.

Jwt:Key: Clave secreta para firmar los tokens JWT.

ApiKey Giphy: La clave de la API de Giphy.

Variables de Entorno: Para anular los valores de appsettings.json y seguridad (Se dejan los valores predefinidos)

Nota: Las variables de entorno son temporales en la sesión de terminal.

C. Migraciones de Base de Datos
Desde la carpeta del backend (PruebaTecnicaGodoy/PruebaTecnica), ejecutar los comandos para crear y aplicar las migraciones.

dotnet ef migrations add InitialCreate
dotnet ef database update

D. Ejecutar el Backend
Una vez configurado, ejecuta el backend:

dotnet run

El backend se iniciará, por defecto, en http://localhost:5281 y https://localhost:7160.

Frontend

1. Clonar el Repositorio
   git clone https://github.com/emilio268/PruebaTecnicaFront
   cd prueba-tecnica-godoy-front

2. Configuración del Frontend (React)
   Abrir una nueva terminal y navegar a la carpeta del proyecto de frontend:

   - cd prueba-tecnica-godoy-front

A. Instalación de Dependencias

npm install

B. Configurar Variables de Entorno para Frontend (Enviadas por correo)

.env

C. Ejecutar el Frontend
Desde la carpeta del frontend, iniciar la aplicación React:

npm run dev #Con Vite

npm start

El frontend se iniciará, por defecto, en http://localhost:5173 (o http://localhost:3000).

La aplicación intentará automáticamente obtener un token JWT del backend (/api/auth/token).

Principios de Diseño

Este proyecto se ha construido teniendo en cuenta:

Principios SOLID: Especialmente la Responsabilidad Única (SRP) y la Inversión de Dependencias (DIP) mediante la inyección de dependencias.

Modularización: Código dividido en componentes y servicios para facilitar el mantenimiento.

Manejo de Errores: Inclusión de lógica básica de manejo de errores y estados de carga en el frontend.

Variables de Entorno: Gestión de datos sensibles fuera del código fuente.

Autenticación JWT: Implementación de una capa de seguridad para la API.
