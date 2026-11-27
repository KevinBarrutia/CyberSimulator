# Usuarios y casos de uso

## Actores

| Actor | Descripción | Dónde trabaja |
|---|---|---|
| Administrador de la organización | Crea la organización, invita operadores, define departamentos y la política de campañas. | Consola |
| Operador de campañas | Arma y lanza simulaciones. Es el “creador de campañas de envío” del encargo. | Consola |
| Analista de riesgo | Lee el dashboard de RR. HH. y ciberseguridad. Puede ser la misma persona que el operador o alguien de personal. | Consola |
| Empleado | Recibe la simulación, practica escenarios y completa cursos. | Correo, página de aterrizaje, portal |
| Aprobador | Figura con autoridad interna para autorizar una audiencia. Puede coincidir con el administrador. | Consola |
| Sistema de correo | Entrega los mensajes desde un dominio autorizado de la organización. | Integración |

Un usuario de consola puede tener más de un rol. Un empleado no entra a la consola de campañas.

## Roles de consola

| Rol | Puede | No puede |
|---|---|---|
| `ORG_ADMIN` | Organización, departamentos, invitaciones, política, todo lo del operador y del analista. | Leer el cuerpo de un formulario de aterrizaje: ese cuerpo no existe en el sistema. |
| `CAMPAIGN_OPERATOR` | Catálogo, borradores, envío tras aprobación, resultados de sus campañas. | Cambiar la política de retención ni exportar el directorio completo si el administrador lo limita. |
| `RISK_VIEWER` | Dashboard, filtros, informes agregados y, si la política lo permite, detalle por persona. | Crear o lanzar campañas. |
| `EMPLOYEE` | Portal propio: insignias, cursos, quizzes, historial de práctica. | Ver el índice de compañeros ni el directorio. |

## Casos de uso

### UC-01 Entrar a la consola

El operador abre la consola e inicia sesión. La sesión identifica organización y rol. Un intento fallido no revela si el correo existe. La sesión caduca y se puede cerrar.

**Hecho cuando:** sin sesión no hay catálogo, campañas ni dashboard.

### UC-02 Mantener el directorio

El administrador importa o edita personas con correo laboral, nombre visible, departamento y estado (activo o de baja). Los departamentos iniciales de ejemplo son Ventas, IT y Finanzas. La organización puede añadir otros.

**Hecho cuando:** una campaña solo puede dirigirse a personas activas de esa organización.

### UC-03 Recorrer el catálogo

El operador ve modelos de simulación agrupados por tema: aviso bancario, paquetería, nómina, herramienta interna, urgencia de verificación. Cada ficha muestra dificultad, señales que enseña, vista previa con marca ficticia y si está publicada.

**Hecho cuando:** el operador elige una plantilla versionada sin redactar un ataque libre desde cero.

### UC-04 Autorizar y lanzar una campaña

El operador crea un borrador: plantilla, audiencia (departamento o lista de personas del directorio), ventana de envío y mensaje de la página de aterrizaje. El aprobador confirma audiencia y periodo. Solo entonces el envío pasa a programado o en curso.

**Hecho cuando:** queda registro de quién aprobó, qué plantilla (con versión), qué audiencia y qué ventana. Una campaña a correos que no están en el directorio no se puede guardar.

### UC-05 Recibir la simulación

La persona recibe un correo de entrenamiento, identificado como simulación según la política de la organización (asunto, pie o ambos). El enlace lleva un testigo opaco de un solo uso lógico ligado a la campaña y a la persona.

**Hecho cuando:** el correo sale por el dominio autorizado de la organización y apunta a la página de aterrizaje de CyberSim.

### UC-06 Caer en el enlace trampa

La persona abre el enlace. El sistema anota el evento `link_clicked` con el momento. La página explica que era una simulación, muestra la señal principal de esa plantilla y ofrece el curso. Si la página muestra un formulario ilustrativo, los valores tecleados no salen del navegador. El servidor solo acepta el testigo y el tipo de evento `submit_attempted`.

**Hecho cuando:** existe el evento de caída y no existe ningún campo de contraseña, tarjeta o texto libre asociado.

### UC-07 Ver el dashboard de riesgo

El analista abre el panel, ve el índice de la organización (0 a 100) y filtra por departamento. Los gráficos muestran evolución de caídas, cursos completados y comparación entre áreas. El filtro vacío muestra toda la organización.

**Hecho cuando:** Ventas, IT y Finanzas se pueden aislar y el índice de cada uno usa la misma fórmula.

### UC-08 Consultar el portal del empleado

La persona entra al portal y ve nivel, insignias, cursos asignados y quizzes. Puede repetir un escenario. El mejor intento es el que cuenta, igual que en el entrenador actual.

**Hecho cuando:** completar un quiz actualiza el progreso que alimenta el índice.

### UC-09 Asignar formación a partir del resultado

Tras una campaña, el analista o una regla de la organización asigna el curso ligado a la plantilla a quien cayó en el enlace, o a todo el departamento. La persona lo ve como pendiente en el portal.

**Hecho cuando:** la asignación queda fechada y el dashboard distingue “asignado” de “completado”.

### UC-10 Practicar un escenario (ya existe)

La persona abre un caso, inspecciona remitente, enlace y texto, marca señales y elige reportar, abrir o dejarlo. El motor puntúa acción y señales. El panel muestra XP y porcentaje de detección.

**Hecho cuando:** el flujo actual de `/modules/phishing/[id]` sigue siendo válido como modo de práctica. En la plataforma, ese resultado se guarda en la cuenta del empleado en lugar de solo en el navegador.

### UC-11 Cerrar y comparar campañas

Al terminar la ventana, la campaña pasa a completada. El analista compara tasa de caída y cursos completados con la campaña anterior del mismo departamento.

**Hecho cuando:** las cifras quedan congeladas para ese periodo y un reintento de envío no las duplica.

### UC-12 Exportar un informe

El analista descarga un resumen del periodo: índice por departamento, tasas y formación. El export agregado no incluye cadenas que la persona haya escrito. El export con nombres solo existe si la política de la organización lo activa y queda auditado.

**Hecho cuando:** el archivo refleja los mismos números que el dashboard.

## Flujos principales

```text
Administrador          Operador                 Empleado                 Analista
     |                    |                        |                        |
     |-- directorio ----->|                        |                        |
     |                    |-- borrador             |                        |
     |-- aprueba -------->|                        |                        |
     |                    |-- envío --------------->|                        |
     |                    |                        |-- clic / práctica       |
     |                    |                        |-- curso y quiz          |
     |                    |                        |                        |
     |                    |<----------- eventos y progreso ----------------->|
     |                    |                        |                        |-- índice y filtro
```

## Historias de aceptación resumidas

- Como operador, quiero entrar con mi usuario para que las campañas queden a mi nombre.
- Como operador, quiero un catálogo de modelos para no redactar cada simulación desde cero.
- Como aprobador, quiero ver la audiencia antes del envío para que la campaña no salga a quien no corresponde.
- Como empleado, quiero una explicación inmediata si pulso el enlace para saber qué señal debía mirar.
- Como analista, quiero filtrar por departamento para decidir dónde hace falta formación.
- Como empleado, quiero insignias y quizzes para ver mi avance sin comparar mi puntuación con la de otros.
- Como administrador, quiero la certeza de que un intento de escribir datos en la página falsa no queda almacenado.
