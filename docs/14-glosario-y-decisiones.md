# Glosario y decisiones abiertas

## Glosario

| Término | Significado en CyberSim |
|---|---|
| Privacy Awareness Hub | Nombre del programa hacia RR. HH. y dirección. |
| CyberSim | Nombre del producto y del repositorio. |
| Operador | Usuario de consola que crea campañas. |
| Analista | Usuario que lee el índice y los informes. Puede ser de ciberseguridad o de RR. HH. |
| Plantilla | Modelo publicado del catálogo, con versión y señales. |
| Escenario | Caso interactivo del portal. Hoy es un JSON de phishing. |
| Señal | Hecho comprobable del mensaje (dominio, URL, urgencia, etc.). |
| Enlace trampa | URL de la propia plataforma, con testigo, que registra la caída y muestra la explicación. |
| Caída | Primera visita que cuenta de una persona a ese enlace durante la campaña. |
| Intento de continuar | Evento `SUBMIT_ATTEMPTED`. La persona siguió en la página. El sistema no tiene lo que escribió. |
| Índice de riesgo humano | Entero 0–100 definido por `hri-v1`. Alto significa más riesgo. |
| Banda | Contenido, atención, alto o crítico, según el rango del índice. |
| Audiencia | Lista de personas congelada al aprobar la campaña. |
| Testigo | Secreto aleatorio del enlace. En base de datos solo está su hash. |
| XP | Puntos de práctica del portal. No entran en el índice. |
| Insignia | Reconocimiento visible para el empleado. No entra en el índice. |
| Retención | Mejor nota de quiz, usada como componente menor del índice. |
| Informe cerrado | Cifras guardadas con la versión de la fórmula. No se reescriben. |
| Buzón de ensayo | Persona del directorio que solo puede entrar en campañas de prueba. |

## Supuestos con los que está escrita la documentación

1. El producto es una aplicación web en español, continuando Next.js, React y Tailwind.
2. El piloto es una organización. El aislamiento multiempresa se prepara desde el modelo y se opera de verdad en la fase 6.
3. La base de la plataforma será PostgreSQL.
4. Los gráficos de organización usarán Recharts.
5. El correo saldrá por un proveedor transaccional y un dominio que la organización controla.
6. La sesión de consola será una cookie httpOnly.
7. El acceso del empleado al portal puede esperar a la fase 4 y, hasta entonces, la práctica sigue en local.
8. Departamentos de ejemplo: Ventas, IT y Finanzas. La organización puede renombrarlos y añadir más.
9. El índice v1 usa los pesos 0,45 / 0,20 / 0,25 / 0,10 descritos en métricas.
10. Por defecto, el analista ve agregados. El detalle por persona lo tiene el administrador hasta que la política se abra.
11. La revelación mínima de una campaña real es el aviso en la página de aterrizaje (`ON_CLICK`). La organización puede exigir pie o asunto.
12. Asignar un curso después de una caída requiere confirmación humana en la primera versión.
13. No hay aplicación nativa ni envío de SMS en las fases 0 a 6.
14. El marco de privacidad de referencia, si la empresa está en la UE, es el RGPD junto con la normativa laboral que corresponda. El texto no es un dictamen jurídico.
15. Las marcas de todo el contenido siguen siendo ficticias, como Banco Litoral.

Si alguno de estos supuestos no encaja, el documento afectado se corrige antes de implementar esa fase.

## Decisiones abiertas

Estas preguntas cambian el diseño. Conviene cerrarlas antes de construir `identity` y `campaigns`.

1. **Acceso de la consola.** ¿Correo y contraseña gestionados por CyberSim, invitaciones de un solo uso, o SSO desde el primer piloto?
2. **Acceso del empleado.** ¿Misma cuenta, enlace mágico al portal, o el SSO de la empresa?
3. **Aprobación.** ¿El operador puede aprobar su propia campaña cuando es la única persona de seguridad, o siempre hace falta una segunda cuenta?
4. **Revelación.** ¿La organización piloto quiere pie visible en todos los correos, o acepta que la simulación se explique al hacer clic?
5. **Detalle nominativo.** ¿RR. HH. verá nombres en el piloto o solo departamentos?
6. **Proveedor de correo.** ¿Cuál está disponible y qué dominio se puede verificar?
7. **Residencia de los datos.** ¿Unión Europea es el requisito del primer cliente?
8. **Quién redacta los cursos?** ¿Se elaboran dentro del proyecto a partir de los cinco escenarios, o los aporta la empresa?
9. **Uso del índice en la empresa.** ¿Hay acuerdo explícito de que no se usa para sanciones? Si no lo hay, el piloto debería limitarse al entrenador y a agregados.
10. **Nombre comercial.** ¿La interfaz debe decir CyberSim, Privacy Awareness Hub, o los dos según la superficie?

## Cómo se cierra una decisión

Se actualiza el documento de esta carpeta que la contenía como supuesto, se anota la fecha y el motivo en un párrafo breve al final de ese documento, y se ajustan el mapa o el contrato solo si cambia un identificador o una ruta. Los identificadores de módulo (`identity`, `directory`, `catalog`, `campaigns`, `trap-events`, `learning`, `risk-dashboard`, `reporting`) se mantienen.
