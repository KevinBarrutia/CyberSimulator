# Calidad, operación y límites

## Objetivo de esta página

Dejar por escrito cómo se trabaja en el repositorio cuando la especificación pase a implementación, y qué comprobaciones son obligatorias en un producto que envía simulación y calcula un índice.

Hoy el repositorio tiene el entrenador. Los comandos de abajo son los de esa línea base.

## Comandos

```text
Dev:   npm run dev
Build: npm run build
Start: npm run start
Lint:  npm run lint
```

No hay script de pruebas en `package.json` todavía. Cuando empiece la plataforma, el conjunto mínimo será:

- Pruebas del motor de puntuación y de la fórmula `hri-v1` con los casos límite del documento de métricas (audiencia vacía, score 0, score 100, redondeo).
- Prueba de la ruta pública: un cuerpo con clave distinta de `event` no aparece en base de datos ni en el logger de prueba.
- Prueba de autorización: un rol sin permiso recibe 403 y una organización no lee a la otra.

Esas pruebas se añaden en el mismo cambio que introduzca la fórmula o la ruta, no en una fase de “calidad” posterior.

## Estructura prevista

La aplicación actual permanece. La documentación vive aquí:

```text
app/                 rutas del entrenador y, más adelante, consola y portal
components/          interfaz
data/scenarios/      casos de phishing
lib/                 motor, criterios, progreso, niveles
types/               contrato del escenario
docs/                esta especificación
```

Cuando existan, las pruebas de lógica pura acompañan a `lib/` o a un directorio `tests/` acordado en ese cambio. No se mezcla el cálculo del índice dentro de componentes de gráfico: el gráfico recibe números ya calculados.

## Estilo

- TypeScript en la aplicación. Identificadores de código y de API en inglés. Textos de interfaz en español.
- Un escenario nuevo es un JSON que cumple `Scenario`, no una pantalla especial.
- La puntuación y el índice son funciones puras con entradas explícitas.
- Componentes de interfaz pequeños, con los estados vacío, carga y error visibles.
- Sin dependencias nuevas hasta que una fase las necesite. Recharts entra con el dashboard, el cliente de correo entra con las campañas, el acceso a PostgreSQL entra con la organización.

## Niveles de prueba por capacidad

| Capacidad | Qué se prueba primero |
|---|---|
| `learning` | `gradeAttempt` frente a un escenario fijo: acierto, fallo, señal omitida, falso positivo, XP nunca negativo. |
| `risk-dashboard` | La fórmula con el ejemplo de Finanzas (score 25) y los extremos. |
| `campaigns` | No se puede aprobar sin audiencia. La misma clave de idempotencia no duplica destinatarios. |
| `trap-events` | Testigo desconocido, ventana cerrada, evento repetido, cuerpo con campos de más. |
| `identity` | Sesión caducada y rol insuficiente. |
| Interfaz | Recorrido manual del flujo de la fase. El dashboard se comprueba con datos conocidos, no solo con un pantallazo. |

## Operación del piloto

- Entorno de ensayo con buzones marcados `isTestMailbox`.
- Producción con dominio de correo verificado y secretos fuera del repo.
- Copias de la base de datos cifradas en reposo según el proveedor, con el mismo plazo de retención.
- Una persona responsable del lado de la organización para pausar una campaña el mismo día si el contenido genera alarma.
- Revisión de plantillas antes de pasarlas a `PUBLISHED`.

## Límites de trabajo

**Siempre**

- Tratar la documentación de `docs/` como contrato cuando se implemente una fase.
- Mantener marcas ficticias en escenarios y plantillas nuevos.
- Validar en el servidor la audiencia, el rol y el cuerpo de la ruta pública.
- Dejar el índice y el XP como números reproducibles por una prueba.

**Preguntar antes**

- Cambiar los pesos de `hri-v1` o el significado de 0 y 100.
- Añadir un proveedor de correo, base de datos o librería de gráficos.
- Guardar un campo nuevo sobre el empleado.
- Activar el detalle nominativo en el dashboard.
- Abrir el editor libre de plantillas.
- Cambiar el esquema de `cybersim-progress-v1` sin una vía para el progreso ya guardado.

**No hacer**

- Persistir contenidos de formularios de simulación, ni en tablas ni en logs.
- Enviar a correos que no estén en el directorio.
- Usar marcas reales de bancos o administraciones en el contenido.
- Incluir en el repositorio claves, contraseñas del proveedor o volcados de directorios reales.
- Convertir el índice en un ranking de personas.
- Ejecutar adjuntos, comandos o “pruebas de payload” como parte del producto.
- Reescribir informes ya emitidos al cambiar la fórmula.

## Definición de hecho de una fase

- Los requisitos de esa fase en [Requisitos y alcance](03-requisitos-y-alcance.md) se pueden demostrar.
- La prueba de minimización pasa si la fase toca la ruta pública.
- La interfaz de la fase se recorre con teclado en el flujo principal.
- `npm run lint` y `npm run build` terminan bien.
- Esta carpeta se actualiza si la fase cambia una decisión (fórmula, estados, roles o rutas).

## Fuente de verdad

Si el código del entrenador y un documento discrepan sobre el XP o los criterios de señal, manda el código hasta que el documento se actualice en el mismo cambio. Si discrepan sobre campañas, índice o privacidad, manda esta carpeta: esa parte aún no está construida y no debe inventarse en la implementación.
