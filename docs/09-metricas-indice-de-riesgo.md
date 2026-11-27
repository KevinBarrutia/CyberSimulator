# Métricas e índice de riesgo

## Para qué existe el índice

El índice de riesgo humano resume, en un entero de 0 a 100, si un departamento está cayendo en las simulaciones y si la formación de ese tema está hecha y retenida. Un número alto pide más capacitación. Un número bajo indica que las caídas son raras y los cursos del periodo están completados.

No mide el valor profesional de una persona ni sirve para sanciones. La interfaz lo llama riesgo de la práctica de seguridad, y el manual interno de la organización debería repetir ese límite.

## Definiciones

Todas las tasas usan **personas distintas** del denominador, no clics brutos.

| Símbolo | Definición |
|---|---|
| Audiencia | Personas materializadas en campañas que cortan el periodo y el filtro de departamento. |
| Caída | Persona con al menos un `LINK_CLICKED` que cuenta para la tasa. |
| Repetición | Persona con caídas en dos o más campañas distintas del periodo. |
| Formación asignada | Personas de la audiencia con al menos un curso del tema asignado, o toda la audiencia si la organización asigna el curso a todo el departamento. |
| Formación completada | De esas personas, las que completaron el curso. |
| Retención | Media de la mejor nota de quiz (0 a 1) de quienes completaron. Si nadie completó, la retención es 0. |

Si la audiencia del filtro es 0, el índice no se muestra como 0. La interfaz usa el estado vacío.

## Fórmula

Componentes entre 0 y 1:

```text
fallRate   = caídas / audiencia
repeatRate = personas con repetición / audiencia
trainingGap = 1 - (formación completada / formación asignada)
```

Si no hay formación asignada, `trainingGap` es 1. La ausencia de un plan de curso no mejora el índice.

```text
raw = 0,45 × fallRate
    + 0,20 × repeatRate
    + 0,25 × trainingGap
    + 0,10 × (1 - retention)

score = redondeo al entero más cercano de (raw × 100), limitado a 0–100
```

Pesos elegidos a propósito:

- La caída pesa más porque es el comportamiento que la campaña observa.
- La repetición evita que una sola persona con muchos clics distorsione, y a la vez penaliza el patrón que se repite entre campañas.
- El hueco de formación pesa lo bastante para que un departamento que no forma no quede “bien” por no haber sido medido todavía en el quiz.
- La retención afina el resultado de quien ya terminó el curso. Pesa menos para no castigar un quiz difícil tanto como un enlace pulsado.

### Ejemplo

Finanzas, 40 personas en audiencia, 8 cayeron, 2 cayeron también en la campaña anterior del periodo, 20 de 40 completaron el curso, nota media 80 %.

```text
fallRate = 8/40 = 0,20
repeatRate = 2/40 = 0,05
trainingGap = 1 - 20/40 = 0,50
retention = 0,80

raw = 0,45×0,20 + 0,20×0,05 + 0,25×0,50 + 0,10×0,20
    = 0,09 + 0,01 + 0,125 + 0,02
    = 0,245

score = 25
```

Banda: atención, en el límite con contenido. El gráfico debe mostrar que el hueco de formación pesa más que las caídas en este ejemplo, para que RR. HH. no lea “25” como “el correo está controlado”.

## Filtro por departamento

- El filtro restringe audiencia, caídas, cursos y quizzes a las personas cuyo departamento es el seleccionado **en el momento del informe actual**.
- El histórico de una campaña ya cerrada, dentro de su propio informe, usa el departamento guardado en el destinatario.
- “Toda la organización” aplica la misma fórmula al conjunto, no la media de los índices departamentales. Una media simple daría el mismo peso a un equipo de 4 que a uno de 400.

## Series temporales

Para la línea semanal se recalcula la fórmula con las campañas y los cursos cuya actividad cae en esa semana. Una semana sin audiencia y sin asignaciones no dibuja un 0 falso: el punto se omite y la línea se interrumpe.

## Métricas que acompañan al índice

| Métrica | Definición |
|---|---|
| Tasa de entrega | Destinatarios `SENT` / destinatarios previstos. |
| Tasa de apertura | Personas con `OPENED` / `SENT`. Es orientativa. Muchos clientes no cargan el recurso de apertura. |
| Tasa de enlace | Personas con `LINK_CLICKED` / `SENT`. Es la tasa que entra en `fallRate` cuando el denominador de audiencia coincide con los enviados. |
| Tasa de continuación | Personas con `SUBMIT_ATTEMPTED` / personas con `LINK_CLICKED`. |
| Tasa de reporte | Personas con `REPORTED` / `SENT`. No resta en la fórmula v1. Se muestra porque reportar es el comportamiento que el entrenador premia. |
| Cobertura de práctica | Escenarios con mejor intento / escenarios publicados del módulo, por persona, agregada. |
| Retención | Definida arriba. |

`fallRate` usa la audiencia materializada. Si parte de los envíos fallan, el detalle de campaña muestra la tasa de enlace sobre `SENT` y el índice lo indica en una nota. No se mezclan los dos denominadores dentro del mismo número sin esa nota.

## Qué no entra en el índice v1

- XP del entrenador. El XP motiva en el portal. Mezclarlo con el riesgo de organización cambia el significado de las dos cifras.
- Aperturas de correo, por ser incompletas.
- Tiempo en la página.
- Comparación entre empresas distintas. No hay benchmark externo en el piloto.

## Informe cerrado

Al generar un informe de periodo se guardan `score`, componentes, denominadores y la versión de la fórmula (`hri-v1`). Un cambio futuro de pesos crea `hri-v2` y no reescribe informes ya emitidos.

## Comprobaciones de la fórmula

- Audiencia 0: no hay score.
- Nadie cae, todos completan con nota 100: score 0.
- Todos caen, todos repiten, nadie tiene el curso: score 100.
- Los pesos suman 1, así que `raw` permanece entre 0 y 1 si cada componente está entre 0 y 1.
- El redondeo es el único paso que puede separar dos departamentos con componentes casi iguales.
