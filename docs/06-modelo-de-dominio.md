# Modelo de dominio

Los nombres de entidad están en inglés porque serán los del contrato técnico. La interfaz los muestra en español.

## Organización y personas

### Organization

Empresa cliente. Límite de aislamiento.

| Campo | Notas |
|---|---|
| id | Identificador interno. |
| name | Nombre visible. |
| sendingDomain | Dominio ya verificado para el correo de simulación. |
| campaignPolicy | Pie obligatorio, plazo máximo de ventana, si el detalle por persona está permitido. |
| retentionMonths | Plazo de eventos de detalle. Propuesta: 24 como máximo. |

### Department

| Campo | Notas |
|---|---|
| id | |
| organizationId | |
| name | Ejemplos de piloto: Ventas, IT, Finanzas. Único por organización. |

### DirectoryPerson

Persona que puede recibir una campaña o entrar al portal. No equivale por sí sola a un usuario de consola.

| Campo | Notas |
|---|---|
| id | |
| organizationId | |
| departmentId | Obligatorio para entrar en tasas por área. |
| email | Único por organización, normalizado en minúsculas. |
| displayName | |
| status | `ACTIVE` o `INACTIVE`. |
| isTestMailbox | Si es verdadero, solo entra en campañas de ensayo. |

### ConsoleUser

Cuenta de la consola.

| Campo | Notas |
|---|---|
| id | |
| organizationId | |
| email | |
| role | `ORG_ADMIN`, `CAMPAIGN_OPERATOR`, `RISK_VIEWER`. |
| directoryPersonId | Opcional. Enlaza al empleado cuando la misma persona también practica. |

El rol `EMPLOYEE` no se guarda aquí. El acceso al portal se resuelve contra `DirectoryPerson`.

## Contenido

### Template

Modelo del catálogo.

| Campo | Notas |
|---|---|
| id | Estable, por ejemplo `tpl-account-lock`. |
| version | Entero. Una campaña guarda la versión usada. |
| theme | `banking`, `delivery`, `payroll`, `internal`, `verification`. |
| difficulty | `easy`, `medium`, `hard`. |
| status | `DRAFT` o `PUBLISHED`. Solo `PUBLISHED` se puede elegir. |
| signalCriterionIds | Criterios de `lib/criteria.ts` que la plantilla enseña. |
| courseId | Curso que ofrece la página de aterrizaje. |
| fictionalBrand | Marca inventada. |

El cuerpo pedagógico (asunto, remitente ficticio, explicación) viaja con la versión. Cambiar el texto publica una versión nueva. Las campañas antiguas siguen apuntando a la anterior.

### Scenario

Caso de práctica del portal. Es el tipo que ya existe en `types/scenario.ts`: categoría, dificultad, correo, inspeccionables, señales, acciones y desenlaces.

Categorías reservadas: `phishing`, `clickfix`, `mfa`, `quishing`, `social`, `malware`.

### Course y Quiz

| Course | Quiz |
|---|---|
| id, title, summary | Pertenece a un curso. |
| scenarioIds ordenados | Preguntas de retención, no una repetición del escenario. |
| badgeId que otorga al completar | `passingScore` de 0 a 100. |
| | `attemptLimit` opcional. El mejor intento válido es el que cuenta. |

### Badge

| Campo | Notas |
|---|---|
| id | |
| name | Texto del portal. |
| rule | Hecho que la concede: escenario detectado, módulo completo, quiz superado, simulación reportada. |

## Campañas y eventos

### Campaign

| Campo | Notas |
|---|---|
| id | |
| organizationId | |
| templateId y templateVersion | Congelados al aprobar. |
| name | Nombre interno, no el asunto del correo. |
| status | Ver máquina de estados. |
| audienceDepartmentId | Nulo si la audiencia es una lista explícita. |
| windowStart, windowEnd | |
| revealPolicy | `FOOTER`, `SUBJECT`, o `ON_CLICK`. |
| createdBy | ConsoleUser. |
| approvedBy, approvedAt | Obligatorios para salir de `PENDING_APPROVAL`. |

### CampaignRecipient

Une campaña y persona en el momento de la aprobación. Una baja posterior en el directorio no borra el hecho de que esa persona estaba en la audiencia.

| Campo | Notas |
|---|---|
| campaignId, directoryPersonId | Únicos en pareja. |
| deliveryStatus | `PENDING`, `SENT`, `FAILED`, `SUPPRESSED`. |
| tokenHash | Hash del testigo del enlace. El testigo en claro solo vive en el correo. |

### CampaignEvent

Hecho medible. Sin columnas de texto libre aportadas por el empleado.

| Campo | Notas |
|---|---|
| id | |
| campaignId | |
| directoryPersonId | |
| type | `DELIVERED`, `OPENED`, `LINK_CLICKED`, `SUBMIT_ATTEMPTED`, `REPORTED`. |
| occurredAt | |
| countsTowardRate | Verdadero solo en el primer evento de ese tipo para la pareja campaña-persona. |

`OPENED` depende de recursos del correo y puede faltar aunque haya clic. Las tasas de caída usan `LINK_CLICKED`, no la apertura.

### LearningProgress

| Campo | Notas |
|---|---|
| directoryPersonId | |
| scenarioId | |
| bestGrade | El mismo shape que `Grade` del motor actual, más `at`. |
| courseAssignments | `ASSIGNED`, `COMPLETED`, con fechas. |
| quizScore | Mejor puntuación 0–100. |
| badges | Identificadores y fecha. |

## Estados de campaña

```text
DRAFT → PENDING_APPROVAL → SCHEDULED → RUNNING → COMPLETED
                 │              │          │
                 │              └──────────┴→ CANCELLED
                 └→ DRAFT
RUNNING → PAUSED → RUNNING
```

| Transición | Condición |
|---|---|
| DRAFT → PENDING_APPROVAL | Hay plantilla publicada, audiencia no vacía de personas activas y ventana válida. |
| PENDING_APPROVAL → SCHEDULED | Un administrador o aprobador distinto del creador confirma. Si la organización tiene una sola persona con permiso, puede autoaprobar y el registro lo indica. |
| SCHEDULED → RUNNING | Llega `windowStart` y el trabajo de envío empieza. |
| RUNNING → COMPLETED | Llega `windowEnd` o el operador cierra. |
| RUNNING → PAUSED | Detiene envíos pendientes. Los enlaces ya emitidos siguen la política de pausa: se recomienda seguir registrando clics y mostrar el aviso. |
| * → CANCELLED | Antes de completar. No borra eventos ya escritos. |

## Reglas de integridad

1. Una persona `INACTIVE` no entra en audiencias nuevas.
2. Una campaña persiste la lista de destinatarios. No se recalcula el departamento en cada lectura histórica.
3. El primer `LINK_CLICKED` con `countsTowardRate` es el que alimenta el índice.
4. `SUBMIT_ATTEMPTED` solo existe si antes hubo `LINK_CLICKED` para ese testigo.
5. Borrar una plantilla publicada no borra versiones ya usadas por campañas.
6. El XP de un escenario no se suma dos veces: cuenta el mejor intento, como en `bestAttempts` hoy.

## Puntuación de escenario (vigente)

Constantes actuales del motor, que el portal conserva:

| Concepto | XP |
|---|---|
| Completar el caso | +10 |
| Acción de éxito | +40 |
| Acción de omisión (`missed`) | +5 |
| Acción de fallo | −15 |
| Cada señal correcta | +15 |
| Cada señal omitida, si el caso tiene señales | −5 |
| Cada marca que no es señal | −10 |

El resultado se trunca a 0 como mínimo. `signalRate` es señales correctas entre señales del caso.

Niveles de perfil: Principiante (0), Observador (80), Analista (220), Cyber Defender (400).
