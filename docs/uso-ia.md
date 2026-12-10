
# Registro de uso de inteligencia artificial – Pulso Abierto API 3

## 1. Contexto

Se utilizó ChatGPT como herramienta de apoyo durante la mejora del proyecto Pulso Abierto, desarrollado con React y TypeScript.

El objetivo fue orientar la implementación de Zustand, la organización de servicios HTTP, la persistencia de favoritos y las pruebas automatizadas con Vitest y Testing Library.

## 2. Consultas realizadas

| Contexto | Prompt o solicitud | Síntesis de la respuesta |
|---|---|---|
| Gestión de estado | Analizar cómo implementar un store de favoritos con Zustand. | Se propuso centralizar los identificadores de favoritos y sus acciones. |
| Persistencia | Implementar persistencia selectiva de favoritos. | Se utilizó el middleware persist de Zustand y localStorage. |
| Servicios HTTP | Revisar la separación entre servicio API y componentes. | Se mantuvo la lógica de solicitudes y normalización en cryptoService. |
| Solicitudes asíncronas | Evitar que respuestas anteriores sobrescriban consultas recientes. | Se utilizó AbortController y comprobación de cancelación. |
| Pruebas | Crear pruebas para servicios, hooks, store y componentes. | Se implementaron pruebas con Vitest y Testing Library. |
| Diagnóstico | Documentar los escenarios técnicos y sus verificaciones. | Se registraron los casos comprobados durante el desarrollo. |

## 3. Evaluación de las sugerencias

### Aceptadas

- Utilización de Zustand para compartir el estado de favoritos.
- Persistencia de favoritos mediante localStorage.
- Separación de la lógica HTTP en un servicio independiente.
- Uso de AbortController para cancelar solicitudes anteriores.
- Pruebas automatizadas con Vitest y Testing Library.

### Modificadas

- Se ajustaron los ejemplos de pruebas a los nombres y estructuras reales del proyecto.
- Se corrigieron configuraciones de Vitest y Vite durante la implementación.
- Se adaptaron las instrucciones para conservar los componentes y funcionalidades existentes.

### Rechazadas

No se incorporaron cambios sugeridos sin verificar su compatibilidad con el proyecto. No se registraron propuestas descartadas que hayan requerido una implementación alternativa.

## 4. Verificación

Las sugerencias aceptadas fueron implementadas y comprobadas mediante:

- 19 pruebas automatizadas aprobadas.
- Compilación correcta con npm run build.
- Revisión de código con npm run lint.
- Pruebas manuales de sincronización y persistencia de favoritos.
- Verificación de navegación mediante teclado.

## 5. Conclusión

La inteligencia artificial se utilizó como apoyo para analizar, orientar y revisar la implementación. Las decisiones finales fueron contrastadas con el código del proyecto, las pruebas automatizadas y las verificaciones funcionales.
