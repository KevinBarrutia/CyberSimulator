# CyberSim

> Aprende a detectar un ataque antes de caer en él.

CyberSim es un entrenador web de concienciación en ciberseguridad. En lugar de leer teoría, la persona se enfrenta a situaciones simuladas: recibe un mensaje, inspecciona el remitente, los enlaces y el contenido, y decide qué hacer. Cada decisión se explica para convertir el error en aprendizaje.

**Demo en vivo:** [https://cybersimulator-delta.vercel.app](https://cybersimulator-delta.vercel.app)

## Objetivo

La mayoría de incidentes de seguridad empiezan con una acción humana: un correo que parece legítimo, un enlace que pide verificar una cuenta o una petición urgente. CyberSim busca reforzar esa primera línea de defensa con práctica guiada y un método sencillo, sin tecnicismos innecesarios y sin castigar el error.

## Principios fundamentales que se practican

Los escenarios se basan en señales comprobables, no en intuiciones:

- **Remitente:** el dominio del correo, no solo el nombre que se muestra.
- **Destino real de los enlaces:** pasar el cursor o inspeccionar la URL antes de pulsar.
- **Urgencia y presión:** los mensajes que obligan a actuar "ya" son una señal de alarma.
- **Petición de datos:** ninguna entidad legítima pide contraseñas, códigos de un solo uso o datos bancarios por correo.
- **Canal alternativo:** ante la duda, verificar por otro medio (web oficial, teléfono conocido).
- **Reportar:** avisar al equipo de seguridad es siempre una buena decisión.

## Funcionalidades

- Cinco escenarios de phishing en español, definidos como datos (JSON) y fácilmente ampliables.
- Inspección de remitente, contenido, Reply-To y URLs simuladas.
- Puntuación basada en la acción elegida y en las señales identificadas.
- Panel personal con XP, nivel de práctica y porcentaje de detección.
- Explicación de cada señal tras completar el escenario.
- Progreso guardado en el navegador (`localStorage`), sin necesidad de cuenta.

## Enfoque y límites

CyberSim es una herramienta **educativa y estática**:

- Todos los escenarios son ficticios: personas, marcas y dominios están inventados.
- Los enlaces no se navegan y los adjuntos no se descargan ni se ejecutan.
- No hay envío de correos, captura de credenciales ni backend.
- No debe usarse para campañas reales ni para introducir datos personales.

## Tecnologías

- [Next.js](https://nextjs.org/) 15 y React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion

## Ejecución en local

Requisitos: Node.js 20.9 o superior y npm.

```bash
git clone https://github.com/TU-USUARIO/cybersim.git
cd cybersim
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000/) en el navegador.

Antes de publicar cambios:

```bash
npm run lint
npm run build
```

## Estructura básica

```text
app/          Rutas y páginas (Next.js App Router)
components/   Interfaz reutilizable (panel, jugador de escenarios)
lib/          Motor de puntuación, progreso y criterios de señales
types/        Tipos TypeScript de escenarios
data/         Escenarios en JSON
docs/         Documentación de producto, arquitectura y seguridad
```

## Despliegue

El proyecto está preparado para desplegarse en [Vercel](https://vercel.com/) conectando el repositorio de GitHub. Vercel detecta Next.js automáticamente y no requiere variables de entorno.

Si necesitas añadir configuración en el futuro, no incluyas secretos en el repositorio ni uses variables `NEXT_PUBLIC_*` con credenciales, ya que serían visibles en el navegador.

## Seguridad

La aplicación incluye una política de seguridad de contenido (CSP) y encabezados de seguridad configurados desde Next.js. Para más detalle sobre los límites éticos y de privacidad del proyecto, consulta [docs/10-seguridad-etica-y-privacidad.md](./docs/10-seguridad-etica-y-privacidad.md).

Si encuentras una vulnerabilidad, abre un issue con una descripción general o contacta directamente con el autor.

## Autor

**Kevin Barrutia** · Estudiante de Desarrollo de Aplicaciones Web (DAW)

- Web: [https://cybersimulator-delta.vercel.app](https://tu-proyecto.vercel.app/)
- LinkedIn: [https://linkedin.com/KevinBarrutia](https://www.linkedin.com/in/kevin-barrutia-1a42a01aa/)
- GitHub: [https://github.com/KevinBarrutia](https://github.com/KevinBarrutia)

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo [LICENSE](./LICENSE).
