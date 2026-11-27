# Mapa de capacidades

CyberSim agrupa varias capacidades que se pueden probar por separado. Este mapa fija los identificadores de módulo, la dirección de las dependencias y el orden de construcción. Los identificadores no se renombran a mitad del proyecto: las especificaciones posteriores los citan tal cual.

## Módulos

| Id | Responsabilidad | Depende de |
|---|---|---|
| `identity` | Organizaciones, usuarios de consola, sesiones, roles, invitaciones. | — |
| `directory` | Empleados, departamentos, altas y bajas, correo laboral. | `identity` |
| `catalog` | Plantillas versionadas, temas, señales pedagógicas, estado publicado. | `identity` |
| `campaigns` | Borradores, aprobación, audiencia, programación y orden de envío. | `identity`, `directory`, `catalog` |
| `trap-events` | Testigo del enlace, página de aterrizaje, eventos sin contenido de formulario. | `campaigns` |
| `learning` | Escenarios de práctica, cursos, quizzes, insignias, progreso del empleado. | `identity`, `directory` |
| `risk-dashboard` | Índice de riesgo humano, filtros por departamento, gráficos. | `directory`, `campaigns`, `trap-events`, `learning` |
| `reporting` | Informes cerrados, exportación agregada y exportación nominativa auditada. | `risk-dashboard` |

## Orden de construcción

```text
identity
   ├── directory
   │      ├── learning
   │      └── campaigns
   └── catalog
          └── campaigns
                 └── trap-events
                        └── risk-dashboard
                               └── reporting

learning entra en risk-dashboard cuando ya existe progreso en servidor.
El entrenador local actual es el borrador de learning y puede seguir en paralelo.
```

Orden recomendado para un solo equipo:

1. `identity`
2. `directory` y `catalog` (en paralelo tras `identity`)
3. `learning` en servidor, migrando el progreso local
4. `campaigns`
5. `trap-events`
6. `risk-dashboard`
7. `reporting`

`learning` no depende de `campaigns`. Por eso el portal puede existir antes del primer envío. `risk-dashboard` espera a los dos, porque el índice mezcla caídas y formación. Construir el gráfico antes de tener ambas fuentes obliga a cambiar el contrato de datos.

## Fronteras

- `catalog` describe qué se enseña. `campaigns` decide a quién y cuándo. Una plantilla no conoce departamentos.
- `campaigns` pide el envío. `trap-events` recibe el resultado. El módulo de eventos no crea campañas.
- `trap-events` no lee cursos. Publica hechos. `risk-dashboard` es quien combina hechos y formación.
- `learning` no envía correo de campaña. Puede enlazar un curso desde la página de aterrizaje mediante el identificador de plantilla.
- `reporting` lee cifras ya calculadas. No tiene una fórmula distinta a la del dashboard.

## Qué se puede entregar solo

| Corte | Módulos | Se puede verificar |
|---|---|---|
| Acceso | `identity` | Un operador entra y otro rol recibe 403 en una ruta de admin. |
| Personas | `directory` | Alta, baja y filtro por departamento sin campañas. |
| Práctica con cuenta | `learning` | El empleado repite un escenario y el XP queda en su cuenta. |
| Simulacro | `campaigns` + `trap-events` | Un envío aprobado genera como mucho un correo por persona y un clic cuenta una vez en la tasa. |
| Gestión | `risk-dashboard` | El índice y el filtro coinciden con un conjunto de eventos y cursos conocido. |
| Evidencia | `reporting` | El archivo exportado coincide con la vista y la descarga nominativa queda auditada. |

## Relación con el repositorio de hoy

| Pieza actual | Módulo de destino |
|---|---|
| `types/scenario.ts`, `data/scenarios/` | `learning` y, como contenido empaquetado, semilla de `catalog` |
| `lib/scenario-engine.ts` | `learning` |
| `lib/progress.tsx` | `learning`, sustituyendo `localStorage` por progreso de cuenta cuando haya identidad de empleado |
| `lib/criteria.ts` | Compartido por `catalog`, `learning` y la página de `trap-events` |
| `components/dashboard-view.tsx` | Sigue siendo el panel del empleado dentro de `learning`, no el dashboard de RR. HH. |
| Rutas `/`, `/modules/phishing`, `/dashboard` | Portal de práctica hasta que exista la consola |

El dashboard de organización es una superficie nueva. No se amplía el panel de XP personal hasta que mezcle datos de toda la empresa.
