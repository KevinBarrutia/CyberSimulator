# CyberSim

CyberSim es un entrenador web de concienciación en ciberseguridad. Permite practicar con escenarios ficticios de phishing, inspeccionar señales y aprender de las decisiones sin abrir enlaces externos ni ejecutar archivos.

> **Estado del proyecto:** el entrenador individual está implementado. La consola de organizaciones, el envío de campañas, las cuentas y la API descritos en [`docs/`](./docs/README.md) son planificación; todavía no existen en la aplicación.

## Funcionalidades actuales

- Cinco escenarios de phishing en español, definidos como JSON.
- Inspección de remitente, contenido, Reply-To y URLs simuladas.
- Puntuación por decisiones y señales detectadas.
- Panel personal con XP, nivel y progreso.
- Persistencia local en el navegador mediante `localStorage`; no hay cuenta ni sincronización entre dispositivos.

Los nombres, personas, marcas y dominios de los escenarios son ficticios. El contenido se representa como texto: los enlaces de los mensajes no se navegan y los adjuntos no se descargan ni ejecutan.

## Tecnología

- Next.js 15 y React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion

Se requiere Node.js 20.9 o posterior y npm.

## Desarrollo local

```bash
npm ci
npm run dev
```

Abre <http://localhost:3000>. Para validar antes de publicar:

```bash
npm run lint
npm run build
```

No se necesitan variables de entorno para la versión actual. No añadas secretos al repositorio ni variables `NEXT_PUBLIC_*` con credenciales: cualquier valor de ese tipo queda expuesto al navegador.

## Despliegue en Vercel con GitHub

1. Sube el repositorio a GitHub.
2. En Vercel, selecciona **Add New → Project** e importa el repositorio.
3. Deja que Vercel detecte Next.js. Los comandos por defecto (`npm install` y `npm run build`) son compatibles; para instalaciones reproducibles puede configurarse `npm ci`.
4. No hacen falta variables de entorno para esta versión.
5. Pulsa **Deploy**. Vercel publicará el proyecto y creará despliegues de vista previa para los cambios enviados a otras ramas o pull requests.

La aplicación aplica una política CSP y encabezados de seguridad desde Next.js. CSP permite scripts y estilos inline por compatibilidad con el runtime actual de Next.js y el diseño; no se habilita `unsafe-eval`.

## Seguridad y alcance

Esta versión pública es una demostración educativa estática en cuanto a datos: no tiene login, backend, envío de correos ni captura de credenciales. El progreso se guarda solo en el almacenamiento local del navegador y puede borrarse desde el panel. No se debe usar para campañas reales ni introducir datos personales.

Lee [`docs/10-seguridad-etica-y-privacidad.md`](./docs/10-seguridad-etica-y-privacidad.md) para los límites de producto y [`docs/README.md`](./docs/README.md) para el contexto y la documentación completa.
