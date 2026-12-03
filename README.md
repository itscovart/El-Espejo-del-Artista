# EL ESPEJO DEL ARTISTA
## Objetivo
Proyecto basado en la creación de un sistema inteligente relacionado con el arte el cual tiene como objetivo ayudar al artista a mejorar sus obras artisticas mediante el analisis de imagenes y retroalimentacion de una IA para obtener conocimiento y darle procesos de mejora al usuario.

## Tecnologias
### FrontEnd
| Nombre | Proposito |
|:------:|:---------:|
|React| Construcción de interfaces mediante componentes.|
|TypeScript| Tipado estático para mejorar la seguridad y mantenibilidad del código.|
|Tailwind CSS| Diseño y estilizado de la interfaz de usuario (UI).|
|Vite| Servidor de desarrollo local y herramienta de compilación para producción.|

### BackEnd
| Nombre | Proposito |
|:------:|:---------:|
|Python (3.14.10)| Llenguaje de programación del backend.|
|FastAPI| Framework para desarrollar la API REST.|
|MySQL| Sistema gestor de bases de datos relacional.|
|OpenCV| Framework para leer y analizar imagenes.|
|Numpy| Framework para manejar de manera más efectiva los números.|

## Vistas
### Inicio
![Vista Inicio](./docs/img/01-inicio.png)

### Acceso
![Vista Acceso](./docs/img/02-acceso.png)

### Analizar Obra 
![Vista Analizar Obra](./docs/img/03-analizar-obra.png)

### Resultado
![Vista Resultado](./docs/img/04-resultado.png)

### Galeria
![Vista Galeria](./docs/img/05-galeria.png)

### Progreso
![Vista Progreso](./docs/img/06-progreso.png)

### Ejercicios
![Vista Ejercicios](./docs/img/07-ejercicios.png)

### Recursos
![Vista Recursos](./docs/img/08-recursos.png)

### Perfil
![Vista Perfil](./docs/img/09-perfil.png)

## Herramientas de Desarrollo
- *Frontend* -> Vercel
- *Backend* -> Render
- *Base de datos* -> Aiven
- *Almacenamiento* -> ImageKit

## Instalación y ejecución
### En la carpeta donde se quiera tener el proyecto, ejecutar:
```shell
git clone https://github.com/itscovart/El-Espejo-del-Artista.git
cd El-Espejo-del-Artista
```

### Antes de realizar la ejecución, se tiene que agregar las variables de entorno:
#### Dentro de la carpeta de frontend
- PowerShell
```shell
@"
VITE_BACKEND_API_URL=http://localhost:8000
"@ | Out-File -FilePath .env -Encoding utf8
```

- Linux / Bash
```shell
cat > .env << 'EOF'
VITE_BACKEND_API_URL=http://localhost:8000
EOF
```

#### Dentro de la carpeta de backend
- PowerShell
```shell
@"
DB_CONEXION=<Tu conexión a tu bd>

JWT_SECRET_KEY=<Tu llave generada de JWT>
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=15
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7

IMAGEKIT_PRIVATE_KEY=<Tu llave API ImageKit>
IMAGEKIT_FOLDER_NAME=

GEMINI_API_KEY=<Tu llave de Gemini AI Studio>
GEMINI_MODEL=gemini-3.5-flash-lite
"@ | Set-Content -Path .env -Encoding utf8
```
- Linux / Bash
```shell
cat > .env << 'EOF'
DB_CONEXION=<Tu conexion a tu bd>

JWT_SECRET_KEY=<Tu llave generada de JWT>
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=15
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7

IMAGEKIT_PRIVATE_KEY=<Tu llave API ImageKit>
IMAGEKIT_FOLDER_NAME=

GEMINI_API_KEY=<Tu llave de Gemini AI Studio>
GEMINI_MODEL=gemini-3.5-flash-lite
EOF
```

#### En caso de no contar con las llaves de las APIs, aqui te dejamos guias de como obtenerlas
- JWT_SECRET_KEY \
https://dev.to/tkirwa/generate-a-random-jwt-secret-key-39j4
- ImageKit \
https://imagekit.io/docs/api-reference/upload-file/upload-file
- Gemini AI Studio \
https://aistudio.google.com/docs/api-key?gad_source=1&gad_campaignid=23417416052


### Frontend
#### Dentro de la carpeta del backend ejecutar los siguientes comandos:
- Verificar versión 3.14.10 de python:
```shell
python --version
```
- Ejemplo de salida:
```shell
Python 3.14.10
```

- Para crear el entorno virtual y no instalar las dependencias en nuestro python nativo:
```shell
python -m venv .venv -> Crear entorno Virtual

source .venv/bin/activate -> MacOS/Linux
.\venv\Scripts\Activate.ps1 -> PowerShell
venv\Scripts\activate.bat -> CMD

pip install -r requirements.txt -> Instalar dependencias
```

- Levantar API:
```shell
fastapi dev
```

### Backend
#### Dentro de la carpeta del frontend ejecutar los siguientes comandos:
- Verificar que este la versión de node 24.22.1, con:
```shell
node -v
```

- Ejemplo de salida:
```shell
v24.22.1
```

- Instalar dependencias
```shell
npm install
```

- Levantar el frontend
```shell
npm run dev
```
