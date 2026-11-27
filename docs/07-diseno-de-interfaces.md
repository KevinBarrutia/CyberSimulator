# Diseño de interfaces

## Lenguaje visual

La consola y el portal continúan la interfaz del entrenador para que el producto se reconozca:

- Fondo oscuro, paneles delimitados, acento teal para la acción principal y el estado positivo.
- Etiquetas de sección en monoespaciada, mayúsculas y tracking amplio.
- Títulos en peso medio, sin gritar el riesgo en rojo a pantalla completa.
- Cifras tabulares en índices, XP y porcentajes.
- Una acción primaria por vista. El resto, borde sutil.

La página de aterrizaje es más directa: una explicación, la señal y un enlace al curso. No imita el sitio de un banco real. Puede mostrar el correo ficticio ya revelado como ejemplo, con la marca inventada de la plantilla.

## Mapa de pantallas

### Consola

| Ruta propuesta | Pantalla | Rol mínimo |
|---|---|---|
| `/console/login` | Acceso | Público de consola |
| `/console` | Inicio: campañas en curso y índice resumido | `RISK_VIEWER` |
| `/console/directory` | Personas y departamentos | `ORG_ADMIN` |
| `/console/catalog` | Catálogo de modelos | `CAMPAIGN_OPERATOR` |
| `/console/catalog/[id]` | Ficha y vista previa | `CAMPAIGN_OPERATOR` |
| `/console/campaigns` | Listado | `CAMPAIGN_OPERATOR` o `RISK_VIEWER` (lectura) |
| `/console/campaigns/new` | Asistente de borrador | `CAMPAIGN_OPERATOR` |
| `/console/campaigns/[id]` | Detalle, aprobación, resultados | Según acción |
| `/console/risk` | Dashboard de RR. HH. / ciberseguridad | `RISK_VIEWER` |
| `/console/reports` | Informes y descargas | `RISK_VIEWER` |

### Portal

| Ruta | Pantalla |
|---|---|
| `/` | Inicio de práctica. Sigue existiendo. |
| `/dashboard` | Perfil del empleado: nivel, XP, insignias, cursos. Evoluciona el panel actual. |
| `/modules/phishing` | Lista del módulo. |
| `/modules/phishing/[id]` | Jugador de escenario. |
| `/courses` | Cursos asignados y completados. |
| `/courses/[id]` | Curso y quiz. |

### Público

| Ruta | Pantalla |
|---|---|
| `/s/[token]` | Aterrizaje de la simulación. El segmento es el testigo opaco. |

## Dashboard de riesgo

Esta es la vista de RR. HH. y ciberseguridad. No reutiliza el título “Tu perfil de detección”, que pertenece al empleado.

### Cabecera

- Título: Índice de riesgo humano.
- Periodo: últimos 90 días por defecto, con selector de campaña o de rango.
- Filtro de departamento: todos, Ventas, IT, Finanzas, y los departamentos reales. Selección única en el piloto. Varios departamentos en una fase posterior.
- El filtro vacío significa toda la organización, no “sin datos”.

### Índice

Número grande de 0 a 100 con una etiqueta de banda:

| Banda | Rango | Uso en interfaz |
|---|---|---|
| Contenido | 0–24 | Seguir el ciclo habitual. |
| Atención | 25–49 | Conviene reforzar el curso del tema dominante. |
| Alto | 50–74 | Prioridad de formación del departamento. |
| Crítico | 75–100 | Revisión con ciberseguridad antes de otra campaña al mismo grupo. |

Debajo, la frase que descompone el número en las cuatro piezas de la fórmula (caídas, repetición, formación pendiente, retención), en porcentaje, para que el índice no sea una caja negra.

### Gráficos

Librería prevista: Recharts.

| Gráfico | Tipo | Lectura |
|---|---|---|
| Índice en el tiempo | Línea | Un punto por semana del periodo filtrado. |
| Caídas y cursos | Barras agrupadas | Por departamento: personas que cayeron al menos una vez y personas con el curso del tema completado. |
| Composición | Barras horizontales apiladas | Peso de cada componente del índice en el filtro actual. |
| Temas | Barras | Plantillas ordenadas por tasa de enlace, para ver qué patrón cuesta más. |

Estados de la vista:

- **Sin campañas.** Mensaje de que el índice de simulación aparecerá con la primera campaña cerrada o en curso, y muestra solo el componente de formación si hay cursos.
- **Cargando.** Reserva de espacio de las tarjetas para evitar saltos.
- **Error.** Texto recuperable y acción de reintentar. Sin volcado técnico.
- **Filtro sin personas.** “Este departamento no tiene personas activas.”

El gráfico no usa el nombre de cada empleado. El detalle nominativo, si la política lo permite, es una tabla aparte con paginación, no un punto en el gráfico.

### Tabla de apoyo

Columnas: departamento, personas activas, cayeron en el enlace, repitieron, cursos completados, retención media, índice. Fila final con el agregado del filtro.

## Asistente de campaña

Pasos en una sola página con progreso, o cuatro pasos si el contenido no cabe:

1. **Modelo.** Tarjetas del catálogo: tema, dificultad, señales, marca ficticia. Vista previa del correo de entrenamiento.
2. **Audiencia.** Departamento o personas buscables del directorio. Contador de destinatarios. Aviso si hay buzones de ensayo mezclados con reales.
3. **Ventana y revelación.** Inicio, fin, política de aviso (`FOOTER`, `SUBJECT`, `ON_CLICK`).
4. **Revisión.** Resumen y botón “Solicitar aprobación”. El lanzamiento inmediato solo aparece si el usuario también puede aprobar.

Después de aprobada, el detalle muestra estados de entrega y, cuando hay eventos, las tasas. No muestra el testigo ni un enlace que el operador pueda reenviar a un tercero.

## Portal del empleado

El panel actual se amplía, no se reemplaza de golpe.

- Se conserva XP, nivel, detección del módulo y lista de casos.
- Se añade una fila de insignias: conseguidas en color, pendientes en el mismo borde con menor énfasis.
- Se añade “Cursos” con estado pendiente o completado y la nota del quiz.
- Se retira de esta vista cualquier índice de departamento. El empleado ve su práctica y sus asignaciones.

El jugador de escenario mantiene el método de tres tiempos: caso, inspección, decisión. Al terminar, el desenlace explica las señales acertadas, las omitidas y las marcas que no lo eran.

## Página de aterrizaje

Estructura:

1. Encabezado claro: “Esto era una simulación de tu organización.”
2. Una señal, con el mismo criterio que el catálogo (dominio, urgencia, enlace, etc.).
3. Qué hacer la próxima vez, en dos o tres frases.
4. Enlace al curso del portal. Si no hay sesión, el enlace lleva al acceso del portal y vuelve al curso.
5. Pie con el nombre de la organización y un contacto interno configurado (buzón de seguridad), no un formulario de datos personales.

Si el testigo no es válido, la página dice que el enlace de simulación no está activo. No indica si la persona existe.

## Accesibilidad y respuesta

- El filtro, las tarjetas y los gráficos tienen un resumen textual. El gráfico no es el único sitio donde está el número.
- Objetivos táctiles cómodos en el portal y en el aterrizaje.
- La consola se diseña primero para escritorio ancho y debe poder usarse en portátil. El portal y el aterrizaje se diseñan también para el ancho de un teléfono.
- El estado no se comunica solo con el teal o el rojo: lleva texto (“Detectado”, “Pendiente”, “Alto”).

## Contenido y tono

- Español claro, frases cortas, igual que el inicio actual.
- Se habla de “caída en el enlace” y de “señal”, no de “usuario torpe” ni de “trampa superada” como burla.
- Los departamentos se nombran como los configuró la organización.
- Las vistas vacías explican el siguiente paso (“Aprueba una campaña”, “Empieza por el primer caso”).
