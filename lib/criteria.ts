export const SIGNAL_CRITERIA = [
  {
    id: "domain_mismatch",
    label: "Dominio del remitente",
    detail:
      "El nombre visible dice una marca, pero la dirección real usa otro dominio. Cuenta el dominio después de la @, no el nombre bonito.",
  },
  {
    id: "reply_to_mismatch",
    label: "Reply-To distinto",
    detail:
      "La respuesta no vuelve a la misma dirección que aparece como remitente. Alguien puede estar usando un nombre de confianza.",
  },
  {
    id: "link_mismatch",
    label: "Texto y URL no coinciden",
    detail:
      "Lo que se lee en el botón no es la dirección real. La URL de destino manda, no el texto del enlace.",
  },
  {
    id: "lookalike_domain",
    label: "Dominio parecido",
    detail:
      "Un guion, una letra de más o un TLD distinto imitan al dominio oficial. Compáralo carácter a carácter.",
  },
  {
    id: "urgency",
    label: "Urgencia artificial",
    detail:
      "Un plazo corto o una amenaza de bloqueo empuja a pulsar sin mirar. Los canales oficiales no exigen decidir en minutos desde un correo.",
  },
  {
    id: "credential_request",
    label: "Piden credenciales",
    detail:
      "Verificar identidad, clave o datos de pago desde un enlace del correo es una petición de acceso, no un aviso.",
  },
  {
    id: "generic_greeting",
    label: "Saludo genérico",
    detail:
      "«Estimado cliente» o «Hola» en un aviso que debería llevar tu nombre. No basta solo, pero suma con otras señales.",
  },
  {
    id: "unexpected_attachment",
    label: "Adjunto no esperado",
    detail:
      "Un archivo que no pediste, sobre todo HTML o un comprimido, no es un justificante. El tipo de archivo importa más que el nombre.",
  },
  {
    id: "external_internal",
    label: "Interno desde fuera",
    detail:
      "Nóminas, facturas o portales de la empresa llegan desde el dominio de la empresa, no desde un dominio nuevo.",
  },
  {
    id: "unusual_request",
    label: "Petición fuera de proceso",
    detail:
      "Aprobar un pago, comprar algo o saltarse el procedimiento habitual por correo, aunque lo firme alguien conocido.",
  },
] as const;

export type CriterionId = (typeof SIGNAL_CRITERIA)[number]["id"];
