## Para instalar dependencias

```bash
$ npm install
```

## Para correr la API

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```


## Cifra Project
# Tecnologías utilizadas

- Backend: NestJS (Node.js framework), TypeScript

- Base de datos: MySQL

- ORM: TypeORM

- Autenticación: JWT (JSON Web Tokens)

- bcrypt: para contraseñas

## Manejo de errores: NestJS exceptions 
- (NotFoundException, UnauthorizedException, InternalServerErrorException, BadRequestException)

## Estructura: 
- DTOs, 
- Entities (Repository), 
- Modules, 
- Controllers, 
- Services
- Guards (para autenticacion de cada endpoint y validacion en los roles)

## Cosas a tener en cuenta:
- Se debe tener Nest instalado y Node js en las variables de entorno del computador donde se corra el proyecto
- Se debe tener instalado mysql corriendo antes de ejecutar el proyecto para que Nest pueda hacer las migraciones de las tablas
- Se debe crear una db llamada 'cifra_db', la creacion de las tablas las hace Nest
- Ejecutar los dos scripts que hay en la ruta 'src/scripts' una vez ejecutado el proyecto y las tablas ya existan en la base de datos
- Antes de usar cualquier entpoint se debe estar logueado 
- Para usar cualquier endpoint se debe poner el token que retornar el entpoint de login en Bearer Token de Authorization

## Usuarios disponibles 

# ROL CLIENTE 
**email**:
- juaniali@gmail.com
**password**
- sesientediciembre2025 

# ROL SOPORTE 
**email**:
- jfelipemendez2103@gmail.com
**password**
- felipe123 

# ROL ADMINISTRADOR 
**email**:
- alex@hotmail.com
**password**
- alex123

## Endpoints: 

# Usuarios

- POST /users → Crear usuario

- GET /users → Listar usuarios

- GET /users/:id → Obtener usuario por ID

- PATCH /users/:id → Actualizar usuario

# Solicitudes (Requests)

- POST /solicitudes → Crear solicitud

- GET /solicitudes → Listar solicitudes del usuario

- GET /solicitudes/:id → Obtener solicitud por ID

- PATCH /solicitudes/:id → Actualizar solicitud

- GET /reportes/solicitudes/:status → Reporte de solicitudes por estado

# Autenticación

- POST /auth/login → Login con JWT