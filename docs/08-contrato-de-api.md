# Contrato de API

Contrato previsto para la plataforma. La interfaz HTTP todavía no está implementada. Cuando se construya, este documento manda sobre los nombres y los errores.

## Convenciones

- Prefijo `/api/v1`.
- Recursos en plural, sin verbos en la ruta. La acción de aprobar o lanzar es un subrecurso o un estado, no `POST /api/sendPhishing`.
- JSON, campos `camelCase`.
- Identificadores opacos en string.
- Fechas en ISO-8601 UTC.
- Enumeraciones en `UPPER_SNAKE`.
- Cada lista acepta `page`, `pageSize` (máximo 100, defecto 20), `sortBy` y `sortOrder` (`asc` o `desc`).

Respuesta de lista:

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalItems": 0,
    "totalPages": 0
  }
}
```

Error único:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "La audiencia está vacía.",
    "details": {}
  }
}
```

| HTTP | Uso |
|---|---|
| 400 | Petición mal formada. |
| 401 | Sin sesión. |
| 403 | Sesión válida sin permiso. |
| 404 | No existe en esta organización, o no se quiere revelar que existe en otra. |
| 409 | Conflicto de estado o petición duplicada aún en curso. |
| 422 | Validación de negocio. |
| 429 | Demasiados intentos de acceso o de resolución de testigos. |

## Sesión

| Método | Ruta | Notas |
|---|---|---|
| POST | `/api/v1/sessions` | Crea sesión de consola. Cuerpo: `email`, `password` o el flujo que se cierre en las decisiones abiertas. |
| DELETE | `/api/v1/sessions/current` | Cierra la sesión. |
| GET | `/api/v1/me` | Organización, rol y nombre. |

`POST /sessions` acepta `Idempotency-Key` opcional. Un login no crea efectos duplicados más allá de la cookie.

## Directorio

| Método | Ruta | Rol |
|---|---|---|
| GET, POST | `/api/v1/departments` | Lectura: analista. Alta: admin. |
| PATCH | `/api/v1/departments/:id` | Admin. |
| GET, POST | `/api/v1/people` | Admin. Filtro `departmentId`, `status`, `q`. |
| GET, PATCH | `/api/v1/people/:id` | Admin. La baja es `status: INACTIVE`. |

Crear persona:

```json
{
  "email": "ana.lopez@empresa.com",
  "displayName": "Ana López",
  "departmentId": "dep_finanzas",
  "isTestMailbox": false
}
```

## Catálogo

| Método | Ruta | Rol |
|---|---|---|
| GET | `/api/v1/templates` | Operador. Filtro `theme`, `difficulty`, `status`. |
| GET | `/api/v1/templates/:id` | Operador. Devuelve la versión publicada y la lista de versiones. |

El piloto no ofrece `POST` de plantillas a la organización. El catálogo lo publica el producto.

## Campañas

| Método | Ruta | Efecto |
|---|---|---|
| GET, POST | `/api/v1/campaigns` | Lista o crea borrador. |
| GET, PATCH | `/api/v1/campaigns/:id` | Lee o edita solo en `DRAFT`. |
| POST | `/api/v1/campaigns/:id/approval-requests` | Pasa a `PENDING_APPROVAL`. |
| POST | `/api/v1/campaigns/:id/approval` | Aprueba. Cuerpo: `{ "decision": "APPROVED" }` o `REJECTED`. |
| POST | `/api/v1/campaigns/:id/cancellation` | Cancela si no está `COMPLETED`. |
| GET | `/api/v1/campaigns/:id/recipients` | Entregas, paginado. Sin testigo. |
| GET | `/api/v1/campaigns/:id/metrics` | Tasas de personas distintas. |

Crear borrador:

```json
{
  "name": "Finanzas · aviso de cuenta · marzo",
  "templateId": "tpl-account-lock",
  "departmentId": "dep_finanzas",
  "windowStart": "2026-03-02T08:00:00Z",
  "windowEnd": "2026-03-09T18:00:00Z",
  "revealPolicy": "FOOTER"
}
```

`POST /approval` y `POST /cancellation` exigen `Idempotency-Key`. La clave se guarda junto al hash del cuerpo. La misma clave con otro cuerpo responde 422. Una segunda petición mientras la primera sigue en curso responde 409. La retención de la clave cubre al menos 7 días.

Aprobar congela `templateVersion` y materializa `CampaignRecipient`. Relanzar la aprobación no crea otra lista.

## Eventos públicos

| Método | Ruta | Auth |
|---|---|---|
| GET | `/api/v1/simulations/:token` | Ninguna. Devuelve solo el contenido pedagógico si el testigo es válido y la ventana está abierta: marca ficticia, señal, `courseId`, nombre de la organización. |
| POST | `/api/v1/simulations/:token/events` | Ninguna. |

Cuerpo permitido del POST, y único:

```json
{ "event": "LINK_CLICKED" }
```

o

```json
{ "event": "SUBMIT_ATTEMPTED" }
```

Cualquier clave adicional, incluidos `password`, `email`, `body` o `fields`, responde 400 y no se escribe evento ni registro con ese cuerpo. `SUBMIT_ATTEMPTED` sin un `LINK_CLICKED` previo responde 422.

La resolución de testigos inválidos responde 404 con el mismo tiempo aproximado que un testigo válido inexistente en ventana, dentro de lo razonable, y entra en el límite de tasa.

`OPENED` y `DELIVERED` los escribe el sistema desde el proveedor de correo, no el navegador del empleado. Esos webhooks validan la firma del proveedor. Un webhook no es contenido de confianza hasta que la firma y el esquema cuadran.

## Aprendizaje

| Método | Ruta | Quién |
|---|---|---|
| GET | `/api/v1/portal/profile` | Empleado autenticado. XP, nivel, insignias, tasas propias. |
| GET | `/api/v1/portal/scenarios` | Empleado. |
| POST | `/api/v1/portal/scenarios/:id/attempts` | Empleado. Cuerpo: `actionId`, `flaggedIds`. Respuesta: el `Grade`. |
| GET | `/api/v1/portal/courses` | Empleado. |
| POST | `/api/v1/portal/courses/:id/quiz-attempts` | Empleado. Respuestas del quiz. La nota se guarda; el detalle de cada opción puede guardarse como ids de opción, no como texto libre ilimitado. |
| POST | `/api/v1/course-assignments` | Analista u operador. Cuerpo: `courseId` y `departmentId` o `personIds`. Exige `Idempotency-Key`. |

El cálculo de la nota del escenario ocurre en el servidor con las mismas reglas que `gradeAttempt`. El cliente no envía el XP.

## Riesgo e informes

| Método | Ruta | Notas |
|---|---|---|
| GET | `/api/v1/risk` | Query: `departmentId`, `from`, `to`. Devuelve índice, componentes y series. |
| GET | `/api/v1/reports` | Informes cerrados. |
| POST | `/api/v1/reports` | Genera uno. `Idempotency-Key`. |
| GET | `/api/v1/reports/:id/export` | Agregado. Query `names=true` solo si la política lo permite; escribe auditoría. |

Ejemplo abreviado de `/api/v1/risk`:

```json
{
  "score": 42,
  "band": "ATTENTION",
  "components": {
    "fallRate": 0.18,
    "repeatRate": 0.04,
    "trainingGap": 0.55,
    "retention": 0.8
  },
  "departments": [
    { "departmentId": "dep_finanzas", "name": "Finanzas", "score": 61 }
  ]
}
```

## Validación en el borde

Se valida al entrar: sesión, rol, organización, cuerpos JSON, webhooks del proveedor y variables de entorno. Entre módulos internos se confía en los tipos ya validados.

Los identificadores de departamento, plantilla y persona se comprueban contra la organización de la sesión antes de crear la campaña.

## Compatibilidad

Los campos nuevos serán opcionales. No se cambia el tipo de `score`, `event` ni los estados de campaña sin una versión de API nueva. Dentro de `v1` se amplía por adición.
