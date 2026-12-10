# Pulso Abierto

Aplicación web para consultar precios de criptomonedas utilizando la API pública de CoinGecko.

## Tecnologías

- React 19
- TypeScript
- Vite
- React Router DOM
- Zod
- CSS
- CoinGecko API

## Funcionalidades

- Consulta de Bitcoin, Ethereum y Solana.
- Cotizaciones en USD, CLP y EUR.
- Búsqueda por nombre o símbolo.
- Visualización de precios y variación porcentual en 24 horas.
- Sistema de criptomonedas favoritas.
- Vista de detalle para cada criptomoneda.
- Validación del formulario mediante Zod.
- Manejo de estados de carga, resultados, ausencia de datos y errores.
- Opción para reintentar consultas.
- Página 404 para rutas inexistentes.
- Interfaz adaptable a dispositivos móviles, tablets y escritorio.

## Estructura del proyecto

```text
src/
├── components/
│   ├── consultation/
│   ├── crypto/
│   └── ui/
├── hooks/
├── pages/
├── schemas/
├── services/
├── types/
├── App.css
├── App.tsx
├── index.css
└── main.tsx
```

## Instalación

Requisitos: Node.js y npm.

1. Clonar o descargar el repositorio.
2. Abrir una terminal en la carpeta del proyecto.
3. Instalar las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

Vite mostrará la dirección local para abrir la aplicación en el navegador.

## Verificaciones

Comprobar las reglas de ESLint:

```bash
npm run lint
```

Generar la compilación de producción:

```bash
npm run build
```

Previsualizar la compilación:

```bash
npm run preview
```

## API externa

Los datos de mercado se obtienen desde CoinGecko mediante su endpoint de mercados:

https://api.coingecko.com/api/v3/coins/markets

La aplicación consulta Bitcoin, Ethereum y Solana.

## Proyecto académico

**Proyecto:** Pulso Abierto  
**Asignatura:** Desarrollo Web  
**Actividad:** API 2  
**Estudiante:** Daleshka Tirado
