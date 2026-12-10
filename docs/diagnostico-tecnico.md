
# Diagnóstico técnico – Pulso Abierto API 3

## 1. Objetivo

Registrar las verificaciones realizadas durante la mejora de Pulso Abierto, identificando posibles fallos, su comportamiento esperado, las soluciones implementadas y los resultados obtenidos.

## 2. Casos de diagnóstico

### Caso 1: solicitudes repetidas

- **Problema analizado:** una consulta anterior podría sobrescribir los resultados de una consulta más reciente.
- **Comportamiento esperado:** cancelar la solicitud anterior y conservar únicamente los resultados de la última consulta.
- **Observación:** se comprobó mediante una prueba automatizada que la primera solicitud se cancela al iniciar una segunda.
- **Hipótesis:** la falta de control de solicitudes asíncronas podría provocar resultados obsoletos.
- **Solución:** utilización de AbortController y comprobación de la cancelación antes de actualizar el estado.
- **Verificación:** prueba automatizada aprobada en `useCryptoPrices.test.tsx`.

### Caso 2: errores durante la consulta

- **Problema analizado:** la API puede responder con errores HTTP o producir errores de conexión.
- **Comportamiento esperado:** informar el problema y permitir reintentar la consulta.
- **Observación:** las pruebas comprobaron el manejo de errores, la limpieza del estado y el reintento exitoso.
- **Hipótesis:** una gestión incompleta de errores podría dejar la interfaz en un estado de carga permanente.
- **Solución:** manejo de excepciones en el hook, estado de error y función de reintento.
- **Verificación:** pruebas de `useCryptoPrices.test.tsx`, `CryptoStatus.test.tsx` y `cryptoService.test.ts`.

### Caso 3: sincronización de favoritos

- **Problema analizado:** un favorito podría aparecer actualizado en el listado, pero no en el detalle.
- **Comportamiento esperado:** mantener el mismo estado de favoritos en ambas vistas.
- **Observación:** se verificó manualmente que agregar y quitar favoritos actualiza el contador y que el detalle refleja el mismo estado.
- **Hipótesis:** mantener estados independientes en distintas páginas podría provocar inconsistencias.
- **Solución:** centralización de favoritos mediante Zustand.
- **Verificación:** navegación entre listado y detalle, además de pruebas del store y de CryptoCard.

### Caso 4: persistencia de favoritos

- **Problema analizado:** los favoritos podrían perderse al recargar la aplicación.
- **Comportamiento esperado:** conservar los favoritos después de cerrar o recargar la página.
- **Observación:** se comprobó manualmente que los favoritos permanecen después de recargar.
- **Hipótesis:** mantener los favoritos únicamente en memoria provocaría su pérdida.
- **Solución:** middleware persist de Zustand con almacenamiento en localStorage.
- **Verificación:** prueba automatizada del almacenamiento y comprobación manual en el navegador.

### Caso 5: accesibilidad mediante teclado

- **Problema analizado:** los botones podrían depender exclusivamente de interacciones con mouse.
- **Comportamiento esperado:** permitir navegar mediante Tab y activar botones con Enter.
- **Observación:** se comprobó que el botón de favoritos recibe foco y permite agregar o quitar criptomonedas utilizando únicamente el teclado.
- **Hipótesis:** la ausencia de controles accesibles limitaría la interacción.
- **Solución:** botones semánticos y atributos aria-pressed y aria-label.
- **Verificación:** prueba manual de navegación y activación mediante teclado.

## 3. Incidencias durante el desarrollo

Durante la configuración del entorno se presentaron dos inconvenientes:

- Vite intentaba observar archivos internos bloqueados de Visual Studio. Se solucionó excluyendo la carpeta `.vs` del observador.
- Se duplicaron instrucciones import y configuraciones en `vite.config.ts`. Se corrigió conservando una única configuración para Vite y Vitest.

Ambos inconvenientes fueron corregidos y se verificó nuevamente la compilación.

## 4. Resultado general

Las verificaciones automatizadas finalizaron con 19 pruebas aprobadas, distribuidas en cinco archivos.

También se comprobó:
- Compilación de producción mediante `npm run build`.
- Revisión estática mediante `npm run lint`.
- Sincronización y persistencia de favoritos.
- Navegación y uso de favoritos mediante teclado.
- Cancelación de solicitudes anteriores.

No se registraron fallos funcionales pendientes en los casos verificados.
