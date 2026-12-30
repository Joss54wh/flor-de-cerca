/* =====================================================================
   FLOR DE CERCA · CONFIGURACIÓN GENERAL
   ---------------------------------------------------------------------
   Este es el único archivo que necesitas editar para cambiar los datos
   de contacto, los mensajes de WhatsApp, las fotografías ambientales y
   las opciones de la sección «Diseña tu detalle».

   · Deja un campo vacío ("") si todavía no tienes ese dato:
     la página lo oculta automáticamente o muestra una alternativa.
   · Guarda el archivo y recarga la página para ver los cambios.
   ===================================================================== */

window.FLOR_DE_CERCA = {
  /* ------------------------------------------------------------------
     MARCA
     ------------------------------------------------------------------ */
  brand: {
    name: "Flor de Cerca",
    slogan: "Un detalle que florece.",
  },

  /* ------------------------------------------------------------------
     CONTACTO
     ------------------------------------------------------------------
     whatsapp  → Número en formato internacional, SOLO dígitos,
                 sin «+», espacios ni guiones.
                 Ejemplo de formato: "521" + 10 dígitos (México),
                 "34" + 9 dígitos (España), "57" + 10 dígitos (Colombia).
     instagram → Usuario de Instagram SIN la arroba.
     email     → Correo de contacto (opcional).
     hours     → Horario de atención, en texto libre (opcional).
     area      → Zona o ciudad donde atienden (opcional).
     note      → Nota breve sobre pedidos, p. ej. anticipación (opcional).
     ------------------------------------------------------------------ */
  contact: {
    whatsapp: "525586038085",
    instagram: "florde.cerca",
    email: "",
    hours: "8:00 a. m. a 8:00 p. m.",
    area: "Ciudad de México",
    note: "",
  },

  /* ------------------------------------------------------------------
     MENSAJES PREPARADOS DE WHATSAPP
     {categoria} y {producto} se reemplazan automáticamente.
     ------------------------------------------------------------------ */
  messages: {
    general:
      "¡Hola, Flor de Cerca! 🌸 Me gustaría crear un detalle especial. ¿Me pueden ayudar?",
    category:
      "¡Hola, Flor de Cerca! 🌸 Me interesa un diseño de la categoría «{categoria}». ¿Me cuentan qué opciones y precios tienen?",
    product:
      "¡Hola, Flor de Cerca! 🌸 Me interesa el diseño «{producto}». ¿Está disponible?",
    builderIntro: "¡Hola, Flor de Cerca! 🌸 Quiero crear un detalle personalizado:",
    builderOutro: "¿Me ayudan a diseñarlo?",
  },

  /* ------------------------------------------------------------------
     FOTOGRAFÍAS AMBIENTALES (opcional)
     Mientras estén vacías se muestran las ilustraciones botánicas de la
     marca. Para usar una foto, colócala en assets/img/ y escribe la ruta,
     por ejemplo: "assets/img/hero.webp".
     Recomendado: formato .webp, vertical, mínimo 1200 px de alto.
     ------------------------------------------------------------------ */
  images: {
    hero: "",
    heroAlt: "",
    essence: "",
    essenceAlt: "",
  },

  /* ------------------------------------------------------------------
     DISEÑA TU DETALLE · opciones del formulario
     Puedes agregar, quitar o renombrar opciones libremente.
     ------------------------------------------------------------------ */
  builder: {
    occasions: [
      "Amor y romance",
      "Cumpleaños",
      "Aniversario",
      "Agradecimiento",
      "Felicitación",
      "Solo porque sí",
    ],
    arrangementTypes: [
      { label: "Ramo", hint: "Envuelto a mano" },
      { label: "Arreglo", hint: "En base o caja" },
      { label: "Detalle pequeño", hint: "Una flor o mini ramo" },
      { label: "Sorpréndanme", hint: "Ustedes eligen" },
    ],
    colors: [
      { label: "Rojos", swatch: "#8E2A2E" },
      { label: "Rosas", swatch: "#E3A3AE" },
      { label: "Blancos", swatch: "#FBF7F2" },
      { label: "Pastel", swatch: "#E9D2C9" },
      { label: "Cálidos", swatch: "#E3B26B" },
      { label: "Lilas", swatch: "#B39BC8" },
    ],
    /* Si defines rangos (p. ej. ["Hasta $500", "$500 – $900"]) se
       mostrarán como opciones. Vacío = campo de texto libre. */
    budgetRanges: [],
    /* Formas de entrega. */
    deliveryTypes: [
      { label: "Entrega en tienda", hint: "Sin costo" },
      { label: "Entrega en metro", hint: "Líneas 2, 8 y 9 · Sin costo" },
      { label: "Entrega personal", hint: "Costo extra según la distancia" },
    ],
  },

  /* ------------------------------------------------------------------
     SITIO
     url → dominio definitivo cuando lo tengas (ej. "https://flordecerca.com").
     ------------------------------------------------------------------ */
  site: {
    url: "https://joss54wh.github.io/flor-de-cerca/",
  },
};
