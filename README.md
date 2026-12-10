# Pulso Abierto

Aplicación web desarrollada con React y TypeScript para consultar precios de criptomonedas mediante la API pública de CoinGecko.

## Tecnologías

- React 19
- TypeScript
- Vite
- React Router DOM
- Zustand
- Zod
- Vitest
- React Testing Library
- ESLint
- CSS
- CoinGecko API

## Funcionalidades

- Consulta de Bitcoin, Ethereum y Solana.
- Cotizaciones en USD, CLP y EUR.
- Búsqueda por nombre o símbolo.
- Visualización de precios y variación porcentual en 24 horas.
- Sistema de criptomonedas favoritas con persistencia en localStorage.
- Vista de detalle para cada criptomoneda.
- Validación del formulario mediante Zod.
- Manejo de estados de carga, resultados, ausencia de datos y errores.
- Opción para reintentar consultas.
- Página 404 para rutas inexistentes.
- Interfaz adaptable a dispositivos móviles, tablets y escritorio.

## Estructura del proyecto

```text
src/
├── assets/
├── components/
│   ├── consultation/
│   ├── crypto/
│   └── ui/
├── hooks/
│   └── __tests__/
├── pages/
├── schemas/
├── services/
│   └── __tests__/
├── store/
│   └── __tests__/
├── tests/
├── App.css
├── App.tsx
├── index.css
└── main.tsx
```

## Instalación

Requisitos: Node.js y npm.

1. Clonar el repositorio:

```bash
git clone https://github.com/Daltirado/pulso-abierto.git
```

2. Ingresar a la carpeta:

```bash
cd pulso-abierto
```

3. Instalar las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

Vite mostrará la dirección local para abrir la aplicación en el navegador.

## Pruebas y verificaciones

Ejecutar las pruebas automatizadas:

```bash
npm test
```

Ejecutar ESLint:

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

## Mejora de mantenibilidad

Se identificó una repetición de la lógica de limpieza de errores del formulario en los eventos de cambio de texto y moneda.

Para mejorar el mantenimiento del código, se creó la función `clearErrors()`, centralizando dicha responsabilidad y reutilizándola en ambos eventos.

La modificación se realizó en `ConsultationPage.tsx`, sin alterar el comportamiento de la aplicación.

**Comprobaciones realizadas después del cambio:**

- 19 pruebas automatizadas aprobadas.
- Compilación de producción exitosa.
- ESLint ejecutado sin errores.

## API externa

Los datos de mercado se obtienen desde CoinGecko mediante su endpoint de mercados:

https://api.coingecko.com/api/v3/coins/markets

La aplicación consulta Bitcoin, Ethereum y Solana.

## Repositorio y despliegue

**Repositorio GitHub:** https://github.com/Daltirado/pulso-abierto

**URL de producción:** https://pulso-abierto-seven-beige.vercel.app/

**URL de producción:** Pendiente de despliegue.

## Verificación final

- Pruebas automatizadas: 19 aprobadas.
- Build de producción: exitoso.
- ESLint: ejecutado sin errores.
- Consulta de precios mediante CoinGecko: comprobada en producción.
- Navegación listado/detalle/regreso: comprobada.
- Recarga directa de rutas internas: comprobada.
- Favoritos y persistencia tras recargar: comprobados.
- Formulario y validaciones: comprobados.
- Diseño móvil y escritorio: comprobados.
- Preview de producción: comprobado mediante npm run preview.
- Despliegue en Vercel: exitoso.
- Configuración de rutas SPA mediante vercel.json: comprobada.

**Fecha de verificación:** 10 de diciembre de 2026.

## Proyecto académico

**Proyecto:** Pulso Abierto  
**Asignatura:** Desarrollo Web  
**Actividad:** API 4
**Estudiante:** Daleshka Tirado
