# Requisitos y alcance

## Alcance de esta especificación

Incluye el producto completo descrito para Privacy Awareness Hub: consola de campañas, simulación autorizada, página de aterrizaje, dashboard de riesgo y portal de aprendizaje.

Distingue lo que el repositorio ya hace de lo que esta especificación añade. Implementar la plataforma es un proyecto posterior. Esta carpeta no autoriza a construirlo hasta que se cierren las decisiones abiertas de [Glosario y decisiones abiertas](14-glosario-y-decisiones.md).

## Estado actual (línea base)

Requisitos que el entrenador ya cumple y que la plataforma debe conservar:

| ID | Requisito | Evidencia actual |
|---|---|---|
| BL-01 | Un escenario de phishing se define como dato, con correo, puntos inspeccionables, señales, acciones y desenlaces. | `data/scenarios/phishing-00*.json`, `types/scenario.ts` |
| BL-02 | La persona puede inspeccionar remitente, cuerpo y enlace antes de decidir. | Jugador de escenario |
| BL-03 | La puntuación usa la acción y las señales marcadas, con suelo en 0 XP. | `lib/scenario-engine.ts` |
| BL-04 | El XP de perfil usa el mejor intento de cada escenario. | `lib/progress.tsx` |
| BL-05 | Hay niveles de práctica: Principiante, Observador, Analista, Cyber Defender. | `lib/levels.ts` |
| BL-06 | El panel muestra detección del módulo y lista de casos. | `components/dashboard-view.tsx` |
| BL-07 | Existen criterios de señal publicados en el inicio. | `lib/criteria.ts` |
| BL-08 | Otros módulos están nombrados y cerrados hasta tener escenarios. | `MODULES` en `lib/scenarios.ts` |

Límites actuales, a propósito: no hay cuentas, no hay envío de correo, no hay departamentos, el progreso no sale del navegador y no hay gráficos de organización.

## Requisitos funcionales de la plataforma

### Identidad y organización

| ID | Requisito |
|---|---|
| F-01 | Un operador inicia y cierra sesión. La sesión está ligada a una organización. |
| F-02 | Los roles son administrador, operador de campañas, analista de riesgo y empleado. |
| F-03 | El directorio guarda personas activas o de baja, con correo único dentro de la organización y un departamento. |
| F-04 | Los departamentos se configuran. El piloto incluye Ventas, IT y Finanzas. |

### Catálogo y campañas

| ID | Requisito |
|---|---|
| F-05 | El catálogo lista plantillas publicadas, con versión, dificultad, tema y señales que enseña. |
| F-06 | Una campaña nace en borrador y no se envía sin aprobación registrada. |
| F-07 | La audiencia es un subconjunto del directorio activo: departamento completo o selección explícita. |
| F-08 | El envío es idempotente: repetir la orden de lanzamiento no duplica correos ni eventos. |
| F-09 | Cada mensaje lleva un enlace con testigo opaco, ligado a campaña y persona. |
| F-10 | La campaña tiene ventana de inicio y fin. Fuera de la ventana el enlace no suma eventos nuevos y muestra que la simulación terminó. |

### Eventos y página de aterrizaje

| ID | Requisito |
|---|---|
| F-11 | Se registran, como máximo, estos hechos: entregado, abierto, enlace pulsado, intento de continuar, reportado por la persona. |
| F-12 | La ruta pública de aterrizaje acepta solo testigo y tipo de evento. Cualquier otro campo se rechaza y no se guarda. |
| F-13 | Tras el clic, la página explica la simulación y la señal principal, y enlaza al curso asociado. |
| F-14 | Un mismo enlace puede registrar el primer clic y los siguientes sin multiplicar a la persona en las tasas. Las tasas usan personas distintas. |

### Dashboard

| ID | Requisito |
|---|---|
| F-15 | El índice de riesgo humano es un entero de 0 a 100. 0 es el menor riesgo del modelo y 100 el mayor. La fórmula está en [Métricas](09-metricas-indice-de-riesgo.md). |
| F-16 | El analista filtra por uno o varios departamentos. Sin filtro ve la organización. |
| F-17 | Los gráficos cubren: índice en el tiempo, caídas frente a cursos completados, y comparación entre departamentos. |
| F-18 | Las cifras del periodo cerrado no cambian si alguien repite un curso más tarde, salvo que el informe se genere de nuevo con una etiqueta de “vista actual”. |

### Aprendizaje

| ID | Requisito |
|---|---|
| F-19 | El portal muestra insignias, cursos asignados, quizzes y el progreso de escenarios. |
| F-20 | Un quiz tiene puntuación de retención. Superarlo queda fechado. |
| F-21 | Se puede asignar un curso a quien cayó o a un departamento. |
| F-22 | Las insignias salen de hechos del producto: primer escenario detectado, módulo completado, quiz superado, campaña reportada en lugar de abierta. |

## Requisitos no funcionales

| ID | Área | Objetivo |
|---|---|---|
| NF-01 | Privacidad | La ruta de aterrizaje no persiste cuerpos de petición. Los registros técnicos de esa ruta tampoco. |
| NF-02 | Aislamiento | Una organización no lee datos de otra. |
| NF-03 | Autorización | Cada operación de consola comprueba rol y organización en el servidor. |
| NF-04 | Auditoría | Aprobaciones, lanzamientos, exportaciones con nombres y cambios de rol quedan en un registro de auditoría. |
| NF-05 | Rendimiento | El dashboard de una organización de hasta 2 000 personas abre la vista principal en menos de 3 segundos en condiciones normales de oficina. |
| NF-06 | Accesibilidad | Consola, portal y página de aterrizaje se pueden usar con teclado y tienen contraste suficiente para texto e indicadores de estado. |
| NF-07 | Idioma | La interfaz de producto está en español. Los identificadores técnicos permanecen en inglés. |
| NF-08 | Disponibilidad del enlace | La página de aterrizaje responde aunque la consola esté en mantenimiento breve, porque el empleado puede abrir el correo en ese momento. |
| NF-09 | Retención | Eventos y progreso se conservan el plazo definido por la organización, con un máximo propuesto de 24 meses. Al vencer, se agregan o se borran. |
| NF-10 | Integridad del correo | El envío usa un dominio que la organización controla y ha autorizado en la política. |

## Fuera de alcance

Queda fuera de este producto, en todas las fases descritas:

- Envío a personas que no están en el directorio de la organización.
- Suplantación de bancos, administraciones u otras empresas reales, y evasión de filtros de correo.
- Guardar, aunque sea cifrado o “temporal”, contraseñas, códigos de un solo uso, documentos de identidad o tarjetas.
- Ejecutar archivos, comandos o páginas que alteren el equipo del empleado.
- Vigilancia continua del correo real de la plantilla (leer el buzón de trabajo fuera de la simulación).
- Ranking público de empleados o notificaciones pensadas para avergonzar.
- Aplicación móvil nativa. El portal es web y debe verse en el móvil.
- Sustituir el SIEM, el cortafuegos o la pasarela de correo de la empresa.

## Prioridad por fase de producto

| Fase | Entra | Queda para después |
|---|---|---|
| 0. Entrenador | Escenarios locales, XP, panel personal | Cuentas y campañas |
| 1. Organización | Login de consola, directorio, departamentos, roles | Envío real |
| 2. Campañas | Catálogo, aprobación, envío, aterrizaje, eventos | Índice compuesto |
| 3. Riesgo | Índice, filtro, gráficos | Insignias avanzadas |
| 4. Portal | Cursos, quizzes, insignias, progreso en servidor | Varios idiomas |
| 5. Canales nuevos | Escenarios de los módulos ya nombrados, dentro del portal | SMS o QR masivos |
| 6. Escala | Varias organizaciones, SSO, exportaciones auditadas | Mercado de plantillas de terceros |

El detalle de salida de cada fase está en [Plan de crecimiento](12-plan-de-crecimiento.md).

## Criterios de hecho del producto piloto

El piloto está hecho cuando se cumplen a la vez:

1. Un administrador crea la organización con Ventas, IT y Finanzas y al menos un operador.
2. El operador lanza una campaña aprobada solo a un departamento.
3. Un enlace pulsado crea `link_clicked` y la página enseña la señal.
4. Una petición a la ruta pública con un campo de contraseña no deja rastro de ese campo.
5. El dashboard filtra el departamento y muestra el índice entre 0 y 100.
6. El empleado completa un quiz y el índice de la vista actual se recalcula con ese hecho.
7. El entrenador de los 5 escenarios sigue siendo utilizable como práctica.
