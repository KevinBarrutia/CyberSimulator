# Plan de crecimiento

Plan de producto, no la lista de tareas de implementación. Cada fase se puede usar por alguien real. La siguiente no empieza porque el calendario lo diga, sino porque la anterior cumple su criterio de salida.

## Fase 0 — Entrenador local

**Estado: hecha en el repositorio.**

La persona practica cinco escenarios de phishing, ve las señales y acumula XP en el navegador. El panel es individual. Los otros módulos están nombrados y bloqueados.

**Se conserva:** escenarios como dato, motor de puntuación, criterios de señal, tono de la interfaz.

## Fase 1 — Una organización

Entra `identity` y `directory`.

- Un administrador crea la empresa, los departamentos y las cuentas de consola.
- El directorio distingue personas activas, de baja y buzones de ensayo.
- El portal de práctica puede seguir en local mientras tanto.

**Sale de la fase cuando** dos roles distintos entran, una persona de baja no aparece como destinatario posible y los datos de una segunda organización de prueba no se ven desde la primera.

## Fase 2 — Primera campaña autorizada

Entra `catalog`, `campaigns` y `trap-events`.

- Catálogo publicado de los cinco temas, con marcas ficticias.
- Borrador, aprobación, envío al dominio verificado y página de aterrizaje.
- Ensayo completo contra buzones de prueba.
- Después, una campaña real a un solo departamento pequeño.

**Sale de la fase cuando** el ensayo demuestra envío único por persona, clic contado una vez y rechazo de cualquier campo extra en la ruta pública. La prueba de rechazo es obligatoria, no opcional.

## Fase 3 — Índice para RR. HH.

Entra `risk-dashboard` en su versión de campañas. Si los cursos aún no existen, `trainingGap` permanece en 1 y la interfaz lo dice (“sin plan de formación todavía”), para no presentar un índice optimista.

- Filtro por departamento.
- Gráficos de índice, caídas y temas.
- Informe agregado descargable.

**Sale de la fase cuando** un analista explica el número de Finanzas usando los componentes, sin abrir la base de datos.

## Fase 4 — Portal que cuenta para el índice

Entra `learning` en servidor: cursos, quizzes, insignias y progreso de escenarios en la cuenta.

- Asignación confirmada por una persona, no automática y silenciosa.
- El índice usa `hri-v1` completo.
- Opción de incorporar el progreso local una sola vez.

**Sale de la fase cuando** un quiz superado mueve el componente de retención y el empleado ve la insignia en otro navegador.

## Fase 5 — Más práctica, mismos canales de envío

Se abren escenarios de MFA, ingeniería social y quishing dentro del portal. ClickFix y archivos llegan cuando el desenlace está revisado y queda claro que nada se ejecuta.

Las campañas de correo siguen siendo el único canal de envío. Un SMS masivo o un QR físico son otro proyecto, con otro consentimiento y otro proveedor.

**Sale de la fase cuando** cada módulo nuevo tiene al menos tres escenarios, uno de ellos legítimo, y el panel del empleado muestra la categoría sin mezclar su XP con el índice de organización.

## Fase 6 — Varias organizaciones y operación

- Alta de organizaciones sin desplegar una copia nueva por cliente, si el aislamiento de la fase 1 se mantiene en pruebas.
- SSO para la consola y el portal.
- Export nominativo auditado.
- Informes que citan la versión de la fórmula.

**Sale de la fase cuando** un cliente nuevo se aprovisiona sin ver datos de otro y el acceso federado respeta los mismos roles.

## Horizonte posterior

Solo después de las seis fases, y con decisión explícita:

- Variantes de texto por organización sobre una plantilla base.
- Recordatorios de cursos.
- Canal adicional de simulación (SMS) con proveedor identificado y la misma regla de no guardar contenidos.
- Benchmark interno entre periodos más largos. Sigue sin haber comparación pública entre empresas.
- API para que el informe alimente el cuadro de mando que la empresa ya tenga.

## Qué se niega a crecer

- Captura de credenciales “solo para el realismo”, aunque el cliente lo pida. Si hace falta más realismo, se mejora la explicación de la señal, no el almacén.
- Editor de HTML libre para operadores en el piloto.
- Ranking de empleados en una pantalla compartida.
- Leer el correo real de la plantilla.

## Riesgos de producto

| Riesgo | Efecto | Respuesta |
|---|---|---|
| El simulacro asusta o enfada | La organización deja el programa. | Pie claro, contacto interno, revelación al clic como mínimo, frecuencia baja. |
| El índice se usa para sancionar | Las personas ocultan dudas y dejan de reportar. | Texto de producto, ausencia de ranking, XP separado del índice. |
| Solo se mira el clic | Se lanzan más campañas y no se forma. | El hueco de formación pesa en la fórmula y el gráfico lo separa. |
| Un log guarda un cuerpo de más | Incidente de datos en un ejercicio de seguridad. | Esquema cerrado, prueba automática de rechazo, logs sin cuerpo. |
| El catálogo imita una marca real | Confusión legal y reutilización indebida. | Revisión previa a publicar y marcas ficticias. |
| El progreso local se toma por métrica de empresa | RR. HH. decide con datos de un solo navegador. | El dashboard de organización ignora `localStorage`. |

## Indicadores de que el producto funciona

En los dos primeros trimestres de un piloto:

- La segunda campaña del mismo departamento tiene una tasa de enlace menor, o el índice baja porque la formación se completó y la tasa no sube.
- Sube la tasa de reporte hacia el canal interno.
- El analista usa el filtro de departamento para elegir el siguiente curso, y puede señalar qué componente movió el índice.
- Cero campos de formulario en el almacén después de las campañas del trimestre.

Si la tasa de enlace no cambia y nadie completa el curso, el índice alto está haciendo su trabajo: el programa todavía no forma, solo mide.
