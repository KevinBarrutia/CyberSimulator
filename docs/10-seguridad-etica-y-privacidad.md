# Seguridad, ética y privacidad

CyberSim solo tiene sentido dentro de un programa autorizado de concienciación. El mismo mecanismo, usado contra personas ajenas a la organización o usado para quedarse con credenciales, deja de ser este producto. Esta página fija los límites de diseño.

## Uso autorizado

- La organización cliente es responsable de tener base para formar a su plantilla y de informar a las personas según su normativa laboral y de privacidad.
- Cada campaña guarda aprobador, audiencia y ventana. Sin eso el envío no existe.
- Los destinatarios salen del directorio propio. No hay importación de listas compradas ni de correos personales.
- El piloto se hace con buzones de ensayo antes del primer departamento real.
- El tono y la frecuencia los marca la política de la organización. El producto propone un máximo de una campaña activa por persona para no convertir el correo interno en ruido.

Este documento no sustituye el criterio jurídico de la empresa. Antes del primer envío real conviene una revisión de privacidad (en la UE, una evaluación de impacto si el delegado de protección de datos lo considera necesario).

## Minimización

Se guarda:

- Identidad laboral ya existente en el directorio (nombre, correo, departamento).
- Metadatos de campaña y eventos del catálogo cerrado (`DELIVERED`, `OPENED`, `LINK_CLICKED`, `SUBMIT_ATTEMPTED`, `REPORTED`).
- Progreso de escenarios, asignaciones, notas de quiz e insignias.
- Auditoría de acciones de consola.

No se guarda:

- Contraseñas, códigos de un solo uso, números de tarjeta, documentos de identidad o cualquier texto escrito en la página de simulación.
- Contenido del buzón real.
- Dirección IP como dato de analítica de la persona. Si un proxy la ve en tránsito, no entra en el modelo de campaña.
- Capturas de pantalla del empleado.

### Regla de la ruta pública

1. El esquema aceptado es exactamente el testigo de la URL más `event`.
2. El servidor descarta el cuerpo si trae claves de más, y responde error **antes** de escribir en el almacén o en el registro de aplicación.
3. Los registros de acceso de esa ruta no incluyen cuerpo ni testigo completo. Pueden incluir un prefijo corto o un hash para soporte.
4. El navegador no envía los valores de un formulario ilustrativo. Esos controles, si se dibujan, no tienen nombre de credencial ni destino de envío.
5. Las copias de seguridad heredan la misma ausencia: no puede restaurarse un secreto que no se escribió.

`SUBMIT_ATTEMPTED` significa “la persona pulsó continuar en la página de simulación”. No significa “tenemos lo que escribió”.

## Testigos y secretos

- El testigo del enlace es aleatorio, largo y se guarda solo hasheado.
- Caduca con la ventana de la campaña.
- Un testigo no sirve para iniciar sesión en el portal.
- Secretos de aplicación (sesión, proveedor de correo, hash) viven fuera del repositorio.
- El catálogo de plantillas es contenido educativo con marcas ficticias. No incluye credenciales reales ni instrucciones para saltarse controles de correo.

## Roles y auditoría

- El servidor vuelve a comprobar rol y organización en cada operación. Ocultar un botón no es el control.
- Exportar con nombres, cambiar roles, aprobar una campaña y ampliar retención generan auditoría: quién, qué, cuándo.
- Un analista ve detalle por persona solo si `campaignPolicy` lo permite. El valor por defecto del piloto es agregado por departamento, con detalle disponible para `ORG_ADMIN`.
- El empleado ve sus datos y no los de sus compañeros.

## Proveedor de correo

- Dominio verificado de la organización.
- El webhook se autentica con la firma del proveedor.
- Plantillas y asuntos pasan por una revisión interna antes de `PUBLISHED`.
- Un fallo del proveedor marca `FAILED` en el destinatario y permite reintento idempotente. No se cambia a un envío manual fuera de la plataforma.

## Retención y derechos

- Detalle de eventos: el plazo de la organización, propuesto entre 6 y 24 meses.
- Al terminar, se conservan agregados sin identificador de persona o se borra el detalle, según la política.
- Una baja en el directorio pone `INACTIVE`, deja de recibir campañas y conserva el histórico el tiempo de retención.
- Si la persona ejerce un derecho de acceso o supresión que la organización estime aplicable, el administrador puede exportar o borrar el detalle de esa persona sin borrar el agregado ya emitido en un informe cerrado. El informe cerrado permanece como cifra histórica.

## Seguridad de la aplicación

- Cookies de sesión `httpOnly`, `Secure`, `SameSite`.
- Contraseñas de consola hasheadas con un algoritmo de contraseñas actual si el acceso es con clave. No se guardan en claro.
- Límite de intentos en el login y en la resolución de testigos.
- Dependencias revisadas al incorporarlas. El envío de correo y la base de datos son las integraciones sensibles.
- Separación de entornos. Una campaña de producción no usa la base de pruebas.

## Contenido pedagógico y seguridad operativa

Los escenarios enseñan a reconocer señales: dominio, Reply-To, URL real, urgencia, petición de verificación, adjunto inesperado, petición fuera de proceso. El desenlace describe la consecuencia en ficción (“habrías entregado la sesión a un sitio falso”) sin pasos para replicar un ataque.

Los módulos futuros de archivos y ClickFix siguen la regla ya escrita en el producto: nada se ejecuta; la interfaz representa el resultado.

## Respuesta si algo sale mal

| Situación | Respuesta de producto |
|---|---|
| Campaña lanzada a un departamento equivocado | Pausar, cancelar envíos pendientes, registrar el incidente interno, informar a las personas si ya recibieron el correo. |
| Sospecha de que un cuerpo de formulario se registró | Tratarlo como incidente de datos: cortar la ruta, localizar el registro, borrarlo, revisar por qué el esquema no rechazó el campo. |
| Testigo filtrado fuera de la empresa | El enlace solo revela una simulación con marca ficticia. Aun así se puede cerrar la ventana para dejar de contar eventos. |
| Empleado asustado por el realismo | La página de aterrizaje y el pie del correo deben ofrecer el contacto de seguridad de la organización el mismo día. |

## Criterio de diseño que bloquea una entrega

No se considera terminada ninguna versión con campañas si existe una prueba en la que un campo de contraseña enviado a la ruta pública queda en base de datos, en logs o en una traza de error.
