# Arquitectura

## Enfoque

CyberSim se mantiene como aplicación web. La plataforma añade un servidor con datos por organización, una consola para quien crea campañas y un portal para quien aprende. El navegador deja de ser el almacén del progreso en el momento en que el resultado debe verse en el dashboard de la empresa.

Tres superficies, un mismo origen de producto:

| Superficie | Quién | Función |
|---|---|---|
| Consola | Administrador, operador, analista | Directorio, catálogo, campañas, índice, informes. |
| Portal | Empleado | Escenarios, cursos, quizzes, insignias. |
| Aterrizaje | Quien abre el enlace del correo | Registrar el evento autorizado y explicar la señal. Debe funcionar sin sesión de consola. |

## Lo que ya está

| Capa | Elección actual |
|---|---|
| Interfaz | Next.js 15 (App Router), React 19, Tailwind CSS 4 |
| Movimiento | Framer Motion |
| Contenido | JSON de escenarios importado en build |
| Puntuación | Función pura `gradeAttempt` |
| Persistencia | `localStorage`, clave `cybersim-progress-v1` |
| Gráficos de organización | No hay. El panel usa cifras y barras simples. |

Comandos de la línea base:

```text
Dev:   npm run dev
Build: npm run build
Start: npm run start
Lint:  npm run lint
```

## Dirección técnica de la plataforma

Decisiones recomendadas, sujetas a las preguntas abiertas:

| Tema | Decisión | Motivo |
|---|---|---|
| Aplicación | Seguir en Next.js y React | El entrenador ya vive ahí. Consola y portal pueden ser rutas del mismo proyecto, separadas por grupo de layout. |
| Datos | PostgreSQL | Relaciones claras entre organización, persona, campaña y evento, y aislamiento por organización en cada consulta. |
| Acceso a datos | Un módulo de servidor por capacidad del mapa | La UI no consulta tablas de otra capacidad saltándose el contrato. |
| Gráficos | Recharts | Encaja con React. Chart.js queda como alternativa si más adelante hace falta un gráfico que Recharts no cubra. Hasta entonces hay una sola librería. |
| Correo | Proveedor transaccional con dominio verificado de la organización | El producto envía simulación autorizada. No implementa su propio motor de suplantación. |
| Sesión de consola | Cookie de sesión httpOnly, caducidad y cierre explícito | La consola es un sitio con datos de empleados. |
| Portal del empleado | La misma sesión u otro inicio acotado al portal, según la decisión de SSO | El empleado no recibe el rol de operador. |
| Enlace trampa | Testigo aleatorio, no predecible, guardado solo como hash | El identificador de la URL no es el id interno de la persona. |
| Trabajos de envío | Cola con reintento idempotente | Un fallo a medias no debe duplicar correos al relanzar. |
| Archivos de escenario | Siguen siendo contenido versionado | El motor de puntuación permanece puro y testeable sin base de datos. |

## Vista lógica

```text
Navegador
  Consola  ─────────────┐
  Portal   ─────────────┤  servidor de aplicación
  Aterrizaje (público) ─┘        │
                                 ├── identity
                                 ├── directory
                                 ├── catalog
                                 ├── campaigns ──> proveedor de correo
                                 ├── trap-events
                                 ├── learning
                                 ├── risk-dashboard
                                 └── reporting
                                 │
                              PostgreSQL
```

La página de aterrizaje tiene un contrato estrecho a propósito. Su manejador valida el testigo, escribe un evento permitido y descarta el resto del cuerpo antes de cualquier registro.

## Aislamiento

Toda fila de negocio lleva `organizationId`, salvo el catálogo global de plantillas mantenidas por CyberSim. Las consultas de consola filtran por la organización de la sesión. Un identificador de otra organización responde como no encontrado, no como prohibido, para no confirmar que el recurso existe.

El catálogo puede tener dos orígenes:

- **Plantillas de producto.** Las publica CyberSim. Todas las organizaciones las leen. No las editan.
- **Variantes de organización.** Una fase posterior puede permitir texto local (nombre de la intranet ficticia). La primera versión usa solo plantillas de producto para mantener la revisión pedagógica.

## Correo y dominio

El mensaje se envía desde un subdominio o dirección que la organización demuestra controlar, por ejemplo `formacion@avisos.empresa.com`. El contenido declara el contexto de entrenamiento según la política elegida (pie visible, aviso en el asunto, o revelación solo al hacer clic). Esa elección es de la organización y queda guardada en la campaña.

CyberSim no pide al operador la contraseña del buzón de los empleados ni acceso de lectura a su correo.

## Página de aterrizaje

Flujo:

1. Resolver el testigo. Si no existe o la ventana cerró, mostrar una página neutra de simulación terminada, sin datos de la persona.
2. Registrar `link_clicked` una vez como evento de tasa. Las visitas posteriores pueden anotarse como repeticiones y no cambian el numerador de personas.
3. Renderizar la explicación de la plantilla (marca ficticia, señal, enlace al curso).
4. Si hay un control de “continuar”, el navegador envía `{ token, event: "submit_attempted" }` y nada más. El servidor rechaza claves adicionales.

No hay campos cuyo `name` sea una credencial. Un formulario ilustrativo, si el diseño lo incluye, no tiene `action` hacia el servidor y se vacía antes de cualquier baliza.

## Cálculo del índice

El índice se calcula en lectura o en un agregado periódico, con la fórmula única de [Métricas](09-metricas-indice-de-riesgo.md). No hay un índice en el cliente y otro en el servidor. El dashboard y el export llaman al mismo cálculo.

## Migración del progreso local

Mientras no hay cuenta de empleado, `localStorage` sigue siendo el modo de práctica. Cuando el portal tenga sesión:

- El primer acceso ofrece incorporar el progreso local a la cuenta, si el formato `cybersim-progress-v1` valida.
- Si la persona rechaza o el JSON no valida, la cuenta empieza vacía y el navegador puede conservar la copia local.
- No se fusionan intentos de forma silenciosa en cada carga.

## Observabilidad

- Métricas de negocio: campañas activas, eventos por tipo, fallos de entrega del proveedor.
- La telemetría de la ruta pública registra código de respuesta, campaña (id interno) y latencia. No registra query strings completas si contienen el testigo en claro, ni cuerpos.
- Errores de aplicación con id de correlación. Sin correos de empleados en el mensaje de error mostrado al operador más allá del que ya está en pantalla de forma intencional.

## Despliegue previsto

Un entorno de producción por instalación piloto es suficiente: aplicación y base de datos en la región que elija la organización (la suposición por defecto es Unión Europea). Secretos de correo y de sesión fuera del repositorio. El catálogo de plantillas viaja con la aplicación, como hoy viajan los JSON.

Entornos: local, pruebas y producción. Una campaña de pruebas solo admite direcciones marcadas como buzón de ensayo en el directorio.
