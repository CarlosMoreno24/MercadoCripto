# Mercado Cripto

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19+-blue.svg)](https://reactjs.org/)
[![Express](https://img.shields.io/badge/Express-5+-lightgrey.svg)](https://expressjs.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4+-orange.svg)](https://www.chartjs.org/)

Una aplicación web de página única (SPA) para monitorear precios de criptomonedas en tiempo real. Desarrollada con React en el frontend y Express.js en el backend, integrada con la API de CoinMarketCap.

## Características

- **Vista en tiempo real** de las principales criptomonedas
- **Búsqueda interactiva** por nombre o símbolo
- **Gráficos comparativos** para visualizar tendencias
- **Información detallada**: precio actual, cambio 24h, volumen, capitalización de mercado
- **Interfaz moderna** y responsiva
- **Actualización automática** cada 60 segundos

## Tecnologías Utilizadas

### Frontend
- **React 19** - Framework para la interfaz de usuario
- **Chart.js** - Librería para gráficos interactivos
- **Axios** - Cliente HTTP para llamadas a la API
- **CSS3** - Estilos personalizados

### Backend
- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web para el servidor
- **Axios** - Para consumir la API externa
- **CORS** - Middleware para manejo de cross-origin

### API Externa
- **CoinMarketCap Pro API** - Fuente de datos de criptomonedas

## Requisitos Previos

- Node.js versión 18 o superior
- npm o yarn
- Clave API de CoinMarketCap (gratuita para uso básico)

## Instalación y Ejecución

### 1. Clonar el repositorio
```bash
git clone https://github.com/CarlosMoreno24/mercado-cripto.git
cd mercado-cripto
```

### 2. Instalar dependencias
```bash
# Instalar dependencias de ambas carpetas (backend y frontend)
npm run install:all

# O instalar manualmente:
# Backend
cd Backend && npm install && cd ..

# Frontend
cd Frontend && npm install && cd ..
```

### 3. Configurar API Key
El backend ya incluye una clave API de CoinMarketCap para desarrollo. Para producción, obtén tu propia clave en [CoinMarketCap Pro API](https://coinmarketcap.com/api/) y actualiza `Backend/server.js`.

### 4. Ejecutar la aplicación
```bash
# Ejecutar backend y frontend simultáneamente
npm run start:all

# O ejecutar por separado:
# Terminal 1 - Backend
npm run start:backend

# Terminal 2 - Frontend
npm run start:frontend
```

### 5. Acceder a la aplicación
Abre tu navegador en `http://localhost:3000` para el frontend y `http://localhost:3001` para el backend (API).

## Uso

1. **Explorar criptomonedas**: La página principal muestra una lista de las principales criptomonedas con sus precios actuales.

2. **Buscar**: Usa la barra de búsqueda para filtrar criptomonedas por nombre o símbolo.

3. **Ver detalles**: Haz clic en una criptomoneda para ver información detallada y su gráfico de precios.

4. **Gráficos**: Los gráficos muestran tendencias de precio para comparación visual.

## Arquitectura del Proyecto

```
mercado-cripto/
├── Backend/                 # Servidor Express
│   ├── server.js           # Punto de entrada del servidor
│   └── package.json        # Dependencias del backend
├── Frontend/               # Aplicación React
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── func/          # Funciones utilitarias
│   │   └── config/        # Configuraciones
│   └── package.json       # Dependencias del frontend
├── package.json           # Scripts para gestión del proyecto
└── README.md              # Este archivo
```

## Scripts Disponibles

- `npm run install:all` - Instala dependencias en backend y frontend
- `npm run start:all` - Inicia backend y frontend simultáneamente
- `npm run start:backend` - Inicia solo el servidor backend
- `npm run start:frontend` - Inicia solo la aplicación frontend
e un Pull Request


⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
