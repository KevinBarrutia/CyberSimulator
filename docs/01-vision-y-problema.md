# Visión y problema

## Nombre

**CyberSim**, presentado hacia la organización como **Privacy Awareness Hub**.

CyberSim nombra el producto técnico y el repositorio. Privacy Awareness Hub nombra el programa que ve Recursos Humanos: medir y reducir el riesgo humano sin convertir la formación en un castigo.

## Objetivo

Dar a una empresa tres capacidades en un mismo sistema:

1. Enviar, con autorización, simulaciones de correo a un grupo o departamento.
2. Saber quién abrió el aviso y quién siguió el enlace trampa, sin guardar los datos que la persona hubiera tecleado.
3. Convertir esa evidencia en formación: cursos, quizzes, insignias y un índice de riesgo por persona agregada y por departamento.

El éxito del producto es una organización que ve bajar el índice de riesgo porque la gente detecta las señales, completa la formación y cae menos en la campaña siguiente.

## Problema

El correo sigue siendo la vía de entrada más común a un incidente que empieza por una persona. Las empresas responden con tres prácticas que se quedan cortas:

- **Charlas genéricas.** Una presentación anual no pone a nadie delante de un remitente, un Reply-To y una URL real.
- **Simulacros opacos.** Algunas campañas cuentan clics y no explican qué había que mirar. El empleado se entera de que “falló” y no de qué señal ignoró.
- **Datos que no deberían existir.** Un simulacro que guarda contraseñas o datos de formularios crea un almacén sensible nuevo, justo en el ejercicio que pretendía reducir riesgo.

Recursos Humanos y ciberseguridad necesitan la misma foto: qué área cae más, quién ya completó el curso y si la formación cambia el comportamiento. Hoy esas cifras viven en hojas distintas o no existen.

## A quién sirve

| Actor | Necesidad |
|---|---|
| Operador de campañas | Diseñar un envío autorizado a un departamento, elegir un modelo del catálogo y ver el resultado. |
| Ciberseguridad | Medir clics, repetición y temas débiles sin montar una infraestructura de ataque. |
| RR. HH. | Ver un índice de 0 a 100 por departamento (Ventas, IT, Finanzas y los que defina la empresa) y asignar formación. |
| Empleado | Practicar con casos, entender el error en el momento y ver insignias y cursos pendientes. |
| Dirección | Un indicador estable de riesgo humano, comparable entre periodos. |

El comprador inicial es una empresa mediana con un responsable de seguridad o de sistemas y un interlocutor de RR. HH. El piloto cabe en una sola organización. El producto está pensado para crecer a varias organizaciones sin mezclar sus datos.

## Qué resuelve en la práctica

- Sustituye el “¿hacemos un phishing al año?” por un ciclo: simular, enseñar en el momento, formar, volver a medir.
- Separa el **evento** (abrió, pulsó, intentó continuar) del **contenido** (lo que escribió). Solo el evento entra en el sistema.
- Une el simulacro y el LMS. Una caída puede asignar un curso. Un quiz superado mejora el índice.
- Reutiliza el criterio pedagógico que ya existe en el entrenador: una señal es un hecho comprobable (dominio, Reply-To, URL, urgencia, petición de credenciales), no una corazonada.

## Resultado que el usuario reconoce

Un operador entra, elige el modelo “aviso de cuenta”, limita la audiencia a Finanzas, programa el envío y, al día siguiente, abre el dashboard. Ve el índice del departamento, la tasa de enlace trampa y cuántas personas tienen el curso de phishing pendiente. Un empleado que pulsó el enlace llega a una página que dice que era una simulación, explica la señal y le ofrece el curso. Si más tarde completa el quiz, su contribución al índice baja.

## Principios de producto

1. **Autorización antes que realismo.** Sin un registro de quién aprobó la audiencia y el periodo, la campaña no sale.
2. **Enseñar la señal, no humillar el clic.** El tono del producto actual (“el objetivo es entender y repetir”) se mantiene en la plataforma.
3. **Minimizar datos.** El menor conjunto que permite medir: identificador de campaña, persona del directorio, tipo de evento, momento. Nada más.
4. **Marcas ficticias.** Las plantillas imitan el patrón de un ataque (urgencia, dominio parecido, petición de verificación) con organizaciones inventadas, como Banco Litoral.
5. **Medir comportamiento y formación juntos.** El índice combina caídas y cursos. Un dashboard solo de clics empuja a la empresa a repetir simulacros. Un dashboard solo de cursos terminados no dice si alguien detecta un correo.
6. **El escenario manda.** Igual que hoy un caso es JSON y la interfaz solo lo representa, una plantilla de campaña es contenido versionado. La aplicación no esconde la lógica de puntuación ni las señales en la presentación.

## Encaje con lo ya construido

La aplicación actual ya cumple la parte de práctica individual:

- Inicio en `/` con el método (llega un caso, inspeccionas, decides).
- Catálogo del módulo en `/modules/phishing`.
- Jugador de escenario en `/modules/phishing/[id]`.
- Panel personal en `/dashboard` con XP, nivel y detección sobre los 5 escenarios.

Eso es el portal del empleado en versión local y anónima. La visión añade organización, campañas y un panel de RR. HH. encima de la misma idea de señales.

## Criterio de éxito del conjunto

- Una organización piloto ejecuta una campaña autorizada de punta a punta.
- El sistema registra aperturas y caídas en el enlace, y el almacenamiento de esa ruta no contiene campos de formulario.
- RR. HH. filtra Ventas, IT y Finanzas y ve un índice 0–100 con la serie del periodo.
- El empleado ve insignias, cursos y un quiz cuya nota entra en el cálculo.
- Una segunda campaña al mismo departamento muestra el índice y la tasa de caída comparados con la primera.
