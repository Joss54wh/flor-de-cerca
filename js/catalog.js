/* =====================================================================
   FLOR DE CERCA · CATÁLOGO
   ---------------------------------------------------------------------
   1) CATEGORÍAS: se muestran siempre como tarjetas. Puedes cambiar
      nombre, descripción o agregar una foto en «image».
      «occasion» (opcional) preselecciona esa ocasión en «Diseña tu detalle».
      «illustration» es el dibujo botánico que se muestra mientras no haya
      foto (los dibujos están en assets/illustrations/).

   2) PRODUCTOS: mientras la lista esté vacía, la página muestra un aviso
      discreto de «catálogo próximamente». En cuanto agregues productos,
      aparecerá automáticamente una galería con filtros por categoría.

      Estructura de un producto (copia, pega y edita):

      {
        name: "Nombre del diseño",
        category: "romanticos",               // id de una categoría
        description: "Descripción breve.",
        price: "$000",                        // texto libre; vacío = «Cotizar»
        image: "assets/img/productos/archivo.webp",
        imageAlt: "Descripción de la fotografía",
        featured: false,                      // true = etiqueta «Favorito»
      },
   ===================================================================== */

window.FLOR_DE_CERCA_CATALOG = {
  categories: [
    {
      id: "romanticos",
      occasion: "Amor y romance",
      name: "Ramos románticos",
      description: "Para decir lo que a veces no cabe en palabras.",
      image: "",
      illustration: "assets/illustrations/cat-romanticos.svg",
    },
    {
      id: "cumpleanos",
      occasion: "Cumpleaños",
      name: "Cumpleaños",
      description: "Un año más merece un detalle que se recuerde.",
      image: "",
      illustration: "assets/illustrations/cat-cumpleanos.svg",
    },
    {
      id: "aniversarios",
      occasion: "Aniversario",
      name: "Aniversarios",
      description: "Para celebrar la historia que siguen escribiendo.",
      image: "",
      illustration: "assets/illustrations/cat-aniversarios.svg",
    },
    {
      id: "detalles",
      name: "Detalles especiales",
      description: "Pequeños gestos que hacen grande un día cualquiera.",
      image: "",
      illustration: "assets/illustrations/cat-detalles.svg",
    },
    {
      id: "personalizados",
      name: "Diseños personalizados",
      description: "Creado desde cero, pensado para una sola persona.",
      image: "",
      illustration: "assets/illustrations/cat-personalizados.svg",
    },
  ],

  products: [
    // Agrega aquí tus productos cuando estén listos.
  ],
};
