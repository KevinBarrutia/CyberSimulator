# CyberSim — Documentación de producto

CyberSim (Privacy Awareness Hub) es una plataforma de concienciación en ciberseguridad para empresas. Combina simulación autorizada de phishing, medición del riesgo humano y formación para empleados.

Esta carpeta es la fuente de verdad del producto. Describe la idea, el problema, los casos de uso, el diseño, los contratos, los límites éticos y el crecimiento. No contiene código de aplicación.

## Cómo leerla

1. [Visión y problema](01-vision-y-problema.md) — qué se construye y para quién.
2. [Usuarios y casos de uso](02-usuarios-y-casos-de-uso.md) — actores y flujos.
3. [Requisitos y alcance](03-requisitos-y-alcance.md) — qué entra en cada fase y qué queda fuera.
4. [Mapa de capacidades](04-mapa-de-capacidades.md) — módulos, dependencias y orden de construcción.
5. [Arquitectura](05-arquitectura.md) — enfoque técnico y encaje con el código actual.
6. [Modelo de dominio](06-modelo-de-dominio.md) — entidades, estados y reglas.
7. [Diseño de interfaces](07-diseno-de-interfaces.md) — consola, portal del empleado y página de aterrizaje.
8. [Contrato de API](08-contrato-de-api.md) — recursos, errores, paginación e idempotencia.
9. [Métricas e índice de riesgo](09-metricas-indice-de-riesgo.md) — score 0–100, departamentos y gráficos.
10. [Seguridad, ética y privacidad](10-seguridad-etica-y-privacidad.md) — autorización, minimización de datos y retención.
11. [Catálogo y aprendizaje](11-catalogo-y-aprendizaje.md) — plantillas, señales, cursos, quizzes e insignias.
12. [Plan de crecimiento](12-plan-de-crecimiento.md) — fases de producto y criterios de paso.
13. [Calidad, operación y límites](13-calidad-operacion-y-limites.md) — comandos, pruebas y reglas de trabajo.
14. [Glosario y decisiones abiertas](14-glosario-y-decisiones.md) — términos, supuestos y preguntas pendientes.

## Dos capas del proyecto

| Capa | Estado | Qué es |
|---|---|---|
| Entrenador de escenarios | Implementado en el repositorio | Módulo de phishing con 5 escenarios JSON, inspección de señales, XP y panel personal. El progreso vive en el navegador (`localStorage`). |
| Plataforma de organización | Especificada, no construida | Login de operadores, directorio, campañas autorizadas, eventos de enlace trampa, dashboard de RR. HH. / ciberseguridad y portal LMS. |

El entrenador es el núcleo pedagógico. La plataforma lo convierte en un programa medible para una organización.

## Decisiones ya tomadas en el código

- Aplicación web con Next.js 15, React 19 y Tailwind CSS 4.
- Un escenario es un documento: la interfaz lo representa y el motor lo puntúa.
- La puntuación premia la acción correcta y cada señal detectada. El mejor intento de cada escenario cuenta para el XP.
- Los módulos previstos y aún cerrados son ClickFix, contraseñas y MFA, smishing y quishing, ingeniería social, y archivos.
- Las marcas de los escenarios son ficticias. El caso de referencia usa Banco Litoral y el dominio `bancolitoral.es`.

## Regla de producto que no se negocia

Una campaña solo existe con autorización de la organización. La página de aterrizaje registra que la persona siguió el enlace. No persiste contraseñas, datos de pago ni el contenido de ningún formulario. El detalle está en [Seguridad, ética y privacidad](10-seguridad-etica-y-privacidad.md).
