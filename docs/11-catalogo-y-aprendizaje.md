# Catálogo y aprendizaje

## Dos piezas que se complementan

| Pieza | Pregunta que responde | Cuándo ocurre |
|---|---|---|
| Campaña | ¿Esta persona sigue el enlace de un aviso verosímil en su trabajo real? | Correo autorizado, una ventana corta. |
| Práctica | ¿Sabe señalar por qué ese aviso falla? | Portal, a su ritmo, con repetición. |

La campaña mide el impulso. La práctica mide la lectura. El índice usa las dos. El catálogo une cada plantilla con las señales y con un curso.

## Criterios de señal

Son los que ya publica el inicio de la aplicación. Una plantilla debe declarar al menos uno. Un escenario de práctica debe poder inspeccionarse hasta confirmar o descartar cada señal.

| Id | Qué comprueba la persona |
|---|---|
| `domain_mismatch` | El dominio tras la @ no es el de la marca. |
| `reply_to_mismatch` | La respuesta iría a otra dirección. |
| `link_mismatch` | El texto del enlace y la URL real difieren. |
| `lookalike_domain` | El dominio imita al oficial con un cambio pequeño. |
| `urgency` | Hay un plazo o una amenaza que empuja a no mirar. |
| `credential_request` | Piden verificar identidad, clave o pago desde el correo. |
| `generic_greeting` | El saludo no identifica a la persona en un aviso que debería hacerlo. |
| `unexpected_attachment` | Llega un archivo no pedido. |
| `external_internal` | Un tema interno llega desde un dominio externo. |
| `unusual_request` | Piden saltarse el proceso habitual. |

`generic_greeting` se documenta como señal de apoyo: sola no basta para cerrar el caso.

## Temas del catálogo inicial

Cada tema usa marca ficticia y un curso asociado. Los cinco escenarios ya escritos en `data/scenarios/` son la semilla de práctica del tema phishing y pueden mapearse a estas fichas cuando se redacte el catálogo de campañas.

| Tema | Patrón que enseña | Dificultad orientativa |
|---|---|---|
| `banking` | Aviso de bloqueo de cuenta y enlace de verificación. | Fácil |
| `delivery` | Paquete retenido, enlace de seguimiento parecido. | Fácil |
| `payroll` | Nómina o documento laboral desde un dominio externo. | Media |
| `internal` | Supuesto compañero o portal interno que pide una acción fuera de proceso. | Media |
| `verification` | Caducidad de acceso o código, con dominio de un carácter distinto. | Difícil |

La ficha publicada muestra: marca ficticia, señales, dificultad, vista previa y curso. No es un editor libre de HTML para el operador en la primera versión. Así la revisión pedagógica no se salta en cada envío.

Un escenario del portal puede ser legítimo a propósito, para que “reportar siempre” no sea la estrategia ganadora. El desenlace de ese caso explica qué señales no estaban.

## Cómo se puntúa la práctica

Se mantiene el motor actual.

- La persona elige una acción: reportar, abrir, ignorar o archivar, según el caso.
- Marca las señales que cree ver.
- El servidor (hoy, la función local) calcula éxito, omisiones y falsos positivos.
- El perfil guarda el mejor XP de ese escenario, no la suma de todos los intentos. Repetir para entender no infla el perfil.
- Niveles: Principiante, Observador, Analista, Cyber Defender.

En la plataforma el intento se envía como `actionId` y `flaggedIds`. El cliente no decide el XP.

## Cursos

Un curso de tema es corto y posterior a la señal, no una política de 40 páginas.

Estructura recomendada:

1. La señal en una frase.
2. Un ejemplo bueno y un ejemplo malo con la marca ficticia.
3. Qué hacer en la empresa (reportar al canal interno, no reenviar el enlace a compañeros como broma).
4. Quiz de retención, de tres a seis preguntas, nota de 0 a 100.

Se supera con 70 o más, salvo que el curso fije otro umbral. Cuenta el mejor intento. La nota entra en `retention` del índice.

Asignación:

- Manual, a un departamento o a personas.
- Sugerida al cerrar la campaña, dirigida a quien tiene `LINK_CLICKED`. El analista confirma. La primera versión no asigna sola en silencio, para que RR. HH. vea el gesto.

## Insignias

Conjunto inicial, visible solo para la propia persona:

| Insignia | Hecho |
|---|---|
| Primera lectura | Primera señal correcta en un escenario. |
| Caso cerrado | Primer escenario con resultado de éxito. |
| Módulo phishing | Los escenarios publicados de phishing con éxito. |
| Quiz del tema | Primer quiz superado. |
| Canal correcto | En una campaña, evento `REPORTED` sin `LINK_CLICKED`. |

Las insignias no modifican el índice. Son el reconocimiento del portal.

## Módulos todavía cerrados

El producto ya reserva estas categorías. Entran como práctica en el portal antes que como campañas por otros canales:

| Categoría | Qué representará | Límite |
|---|---|---|
| `mfa` | Avisos de caducidad y páginas de acceso ficticias. | No se piden códigos reales. |
| `quishing` | SMS y QR dibujados en el escenario. | No hay envío masivo de SMS en el plan cercano. |
| `social` | Chat o llamada transcrita que pide un favor fuera de proceso. | No hay llamada automática al teléfono del empleado. |
| `clickfix` | Una pantalla que pide pegar un comando. | El comando no se ejecuta. Se muestra el desenlace. |
| `malware` | Un adjunto o una descarga. | Ningún archivo sale del escenario ni se abre en el equipo. |

## Autoría de contenido

- Cada plantilla y cada escenario tienen una versión y un criterio de señal comprobable.
- El texto evita marcas reales de bancos, paquetería o administraciones.
- Antes de `PUBLISHED`, alguien distinto del redactor revisa: señales declaradas, desenlace sin procedimiento de ataque, y enlace de campaña apuntando solo al dominio de CyberSim.
- Un cambio de redacción es versión nueva. Las campañas ya aprobadas conservan la versión congelada.

## Del navegador a la cuenta

Hoy el progreso está en `localStorage` bajo `cybersim-progress-v1`. Es válido para practicar en un equipo. No sirve para el índice de la empresa ni para cambiar de navegador.

Cuando exista el portal con sesión, la persona podrá incorporar ese archivo una vez. El servidor valida la forma del intento y recalcula el XP con el motor. No confía en el XP guardado en el cliente.
