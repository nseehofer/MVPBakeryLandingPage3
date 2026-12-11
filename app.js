/* =========================================================
   FIPPBA · Idea 3 · Obrador contemporáneo
   Datos institucionales + render + interacciones
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------
     Íconos
     --------------------------------------------------------- */
  var ICONS = {
    arrow: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUpRight: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    pin: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    phone: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.6 3h2.8l1.4 3.5-2 1.2a12 12 0 0 0 5.5 5.5l1.2-2L19 12.6v2.8A2.6 2.6 0 0 1 16.4 18C9.6 17.6 4.4 12.4 4 5.6A2.6 2.6 0 0 1 6.6 3Z"/></svg>',
    clock: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    bell: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>',
    chevron: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>',
    send: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></svg>',
    chat: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.5-4.5A8 8 0 1 1 21 12Z"/><path d="M8 11h8M8 15h5"/></svg>',
    chart: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><path d="M4 7l6-4 6 6 4-5"/></svg>',
    building: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6M9 11h.01M15 11h.01"/></svg>',
    bulb: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.2.9 1.9V16h5.2v-.2c0-.7.3-1.4.9-1.9A6 6 0 0 0 12 3Z"/></svg>',
    cap: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z"/><path d="M6 10v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M21 8.5V14"/></svg>',
    facebook: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 8.5V7c0-.8.2-1.2 1.4-1.2H17V3.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v1.5H8.5V12h2.3v9H14v-9h2.7l.4-3.5H14Z"/></svg>',
    twitter: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 4h4.3l4 5.5L17.1 4H20l-6 7 6.4 9H16l-4.3-6L6.6 20H4l6.4-7.4L4 4Z"/></svg>',
    plus: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>'
  };

  /* ---------------------------------------------------------
     Datos centrales del sitio
     --------------------------------------------------------- */
  var siteData = {
    navigation: [
      { label: "Inicio", href: "#inicio" },
      { label: "Quiénes somos", href: "#quienes-somos" },
      { label: "Servicios", href: "#servicios" },
      { label: "Contacto", href: "#contacto" }
    ],

    header: {
      location: "Beguerestain 2037 · Avellaneda, Bs. As.",
      orgLong: "Federación Industrial Panaderil de la Provincia de Buenos Aires",
      orgShort: "Federación Industrial Panaderil",
      cta: { label: "Hablemos", href: "#contacto" }
    },

    hero: {
      eyebrow: "Desde 1952 · Provincia de Buenos Aires",
      title: 'La voz de la industria <em>panaderil</em> bonaerense.',
      lead: "Representamos, asesoramos y acompañamos a los centros panaderos de toda la provincia. Una institución al servicio de quienes hacen el pan de todos los días.",
      actions: [
        { label: "Conocé la Federación", href: "#quienes-somos", style: "dark" },
        { label: "Nuestros servicios", href: "#servicios", style: "outline" }
      ],
      tags: ["Representación gremial", "Asesoramiento", "Capacitación"],
      image: "assets/img/hero-panaderia.jpg",
      imageAlt: "Variedad de panes artesanales en una panadería bonaerense",
      badgeLabel: "Desde",
      badgeValue: "1952",
      overlayTitle: "70+ años de oficio",
      overlayText: "Provincia de Buenos Aires"
    },

    manifesto: {
      label: "Nuestro manifiesto",
      title: "Un camino recto, por el bien común de toda la familia panaderil.",
      paragraphs: [
        "La historia de nuestra institución ha trazado el camino a la actual conducción. Un camino recto, sin dobles ni curvas, que nos condiciona a esforzarnos aún más en nuestro trabajo, haciéndolo por el bien común de toda la familia panaderil.",
        "Sembramos proyectos y cosechamos realidades tangibles que marcan el camino para los que continúen nuestra labor. Difundimos la información del gremio porque entendemos que la comunicación institucional es una herramienta más en la toma de decisiones."
      ],
      meta: "Avellaneda · Provincia de Buenos Aires"
    },

    quote: {
      label: "Carta del presidente",
      text: "Cuando asumimos la conducción nos propusimos ordenar las cuentas, transparentar la gestión y hacerla a puertas abiertas. Hoy, con mucho orgullo, podemos decir: tarea cumplida.",
      name: "Dr. Raúl Santoandré",
      role: "Presidente de FIPPBA",
      image: "assets/img/presidente.jpg",
      imageAlt: "Dr. Raúl Santoandré, presidente de FIPPBA"
    },

    stats: {
      label: "FIPPBA en números",
      note: "Datos institucionales",
      items: [
        { value: 70, suffix: "+", label: "Años de historia" },
        { value: 17, suffix: "", label: "Centros asociados" },
        { value: 23, suffix: "", label: "Cargos directivos" },
        { value: 5, suffix: "", label: "Ejes de servicio" }
      ]
    },

    servicesPreview: {
      label: "Servicios",
      title: "Cinco ejes de trabajo para el sector panadero.",
      lead: "Defender los intereses de la industria, acompañar a cada asociado y fortalecer el futuro de las panaderías bonaerenses.",
      linkLabel: "Ver los 5 ejes",
      linkHref: "#servicios"
    },

    about: {
      label: "Quiénes somos",
      title: "Una institución que trabaja por toda la familia panaderil.",
      paragraphs: [
        "La historia de nuestra institución ha trazado el camino a la actual conducción. Un camino recto, sin dobles ni curvas, que nos condiciona a esforzarnos aún más en nuestro trabajo, haciéndolo por el bien común de toda la familia panaderil.",
        "Sembramos proyectos y cosechamos realidades tangibles que marcan el camino para los que continúen nuestra labor. Difundimos la información del gremio porque entendemos que la comunicación institucional es una herramienta más en la toma de decisiones."
      ],
      image: "assets/img/nosotros-panaderia.jpg",
      imageAlt: "Interior de una panadería bonaerense con su vidriera de productos",
      caption: "La vidriera de una panadería bonaerense.",
      credit: "Archivo FIPPBA",
      linkLabel: "Conocé al equipo",
      linkHref: "#aboutTabsMount",
      badgeValue: "1952",
      badgeLabel: "Año de fundación"
    },

    tabs: {
      label: "Información institucional",
      initial: "equipo",
      items: [
        {
          id: "equipo",
          label: "Equipo",
          kicker: "La conducción",
          title: "Conocé al equipo",
          intro: "Somos muchos en la nueva comisión directiva. Aquí presentamos parte de la misma, pero todos están muy presentes."
        },
        {
          id: "comision",
          label: "Comisión directiva",
          kicker: "Comisión directiva",
          title: "23 cargos, una misma mesa de trabajo.",
          intro: "Comisión Directiva · Período 2021 / 2025."
        },
        {
          id: "historia",
          label: "Historia",
          kicker: "Memoria institucional",
          title: "Historia",
          intro: ""
        },
        {
          id: "centros",
          label: "Centros",
          kicker: "Presencia provincial",
          title: "Centros",
          intro: "17 centros de industriales panaderos asociados a lo largo de la provincia de Buenos Aires."
        }
      ]
    },

    team: [
      {
        initials: "RS",
        role: "Presidente",
        name: "Dr. Raúl Santoandré",
        city: "Lanús",
        bio: "Panadero de cuna, abocado permanentemente a llevar a buen puerto los destinos de FIPPBA. Incansable relacionamiento con directivos del Gobierno para afrontar la crisis panadera."
      },
      {
        initials: "CG",
        role: "Vicepresidente 1°",
        name: "Carlos Javier Guiralde",
        city: "La Matanza",
        bio: "Acompaña la conducción institucional y el vínculo permanente con los centros panaderos de la provincia. Coordina acciones territoriales junto a los asociados."
      },
      {
        initials: "CM",
        role: "Secretario",
        name: "Cristian Malsenido",
        city: "Almirante Brown",
        bio: "Coordina la actividad institucional y la comunicación con los asociados, atendiendo sus requerimientos y articulando con los centros panaderos."
      },
      {
        initials: "ML",
        role: "Tesorero",
        name: "Martín Leiras",
        city: "Lanús",
        bio: "Responsable de la administración y transparencia de las cuentas de la Federación, junto a la comisión revisora de cuentas."
      }
    ],

    commission: {
      groups: [
        {
          title: "Conducción",
          items: [
            { role: "Presidente", name: "Dr. Raúl Santoandré", city: "Lanús" },
            { role: "Vicepresidente 1°", name: "Carlos Javier Guiralde", city: "La Matanza" },
            { role: "Vicepresidente 2°", name: "Luis Benito Siciliano", city: "Lomas de Zamora" },
            { role: "Secretario", name: "Cristian Malsenido", city: "Alte. Brown" },
            { role: "Prosecretario", name: "Néstor Fabián López", city: "Tres de Febrero" },
            { role: "Tesorero", name: "Martín Leiras", city: "Lanús" },
            { role: "Pro-tesorero", name: "Aldo Javier Uldani", city: "Pte. Perón" },
            { role: "Secretario de Actas", name: "Claudio Alejandro Cova", city: "San Martín" }
          ]
        },
        {
          title: "Vocales titulares",
          items: [
            { role: "Vocal 1°", name: "Héctor Miguel Trinidad", city: "Bahía Blanca" },
            { role: "Vocal 2°", name: "Ricardo Darío Santillán", city: "Ezeiza" },
            { role: "Vocal 3°", name: "Luis Ricardo Kler", city: "Esteban Echeverría" },
            { role: "Vocal 4°", name: "Rubén Darío Fernández", city: "La Matanza" },
            { role: "Vocal 5°", name: "Guillermo Ayala", city: "Lanús" }
          ]
        },
        {
          title: "Vocales suplentes",
          items: [
            { role: "Suplente 1°", name: "Sergio Alejandro Izzo", city: "Merlo" },
            { role: "Suplente 2°", name: "Geremías Gonzalo Barragán", city: "Oeste" },
            { role: "Suplente 3°", name: "Miguel Ángel Castro", city: "Azul" },
            { role: "Suplente 4°", name: "Gustavo Daniel Pastorino", city: "San Fernando / Tigre" },
            { role: "Suplente 5°", name: "Víctor Rubén Insaurralde", city: "Vte. López" },
            { role: "Suplente 6°", name: "Máximo O. Fernández", city: "Berazategui" }
          ]
        },
        {
          title: "Comisión revisora de cuentas",
          items: [
            { role: "Revisor titular", name: "Fernando Gabriel Maldotti", city: "Escobar" },
            { role: "Revisor titular", name: "Walter Leguizamón", city: "Chascomús" },
            { role: "Revisor suplente", name: "Daniel Ottino", city: "Olavarría" },
            { role: "Revisor suplente", name: "Víctor Hugo Barsola", city: "Tandil" }
          ]
        }
      ]
    },

    history: {
      tag: "Acta institucional",
      year: "1988",
      title: "Asamblea General Extraordinaria del 20 de diciembre de 1988",
      lead: [
        "En la Ciudad de Avellaneda, a los veinte días del mes de diciembre de 1988, siendo las veinte horas, se reúnen en la Sede Social, sita en Beguerestain 2037, la Asamblea General Extraordinaria de la Federación Panaderil de la Provincia de Buenos Aires, convocada por la presidencia con la antelación correspondiente y de la manera dispuesta por los estatutos.",
        "Preside la Asamblea el Sr. Raúl Oscar Ripaldi, actuando como Secretario General el señor Alberto Marzio. Se encuentran presentes los delegados de las entidades panaderiles afiliadas a la Federación Industrial Panaderil de la Provincia de Buenos Aires."
      ],
      more: [
        "Previa designación de la Comisión Escrutadora y de Poderes entre los asambleístas, y dando cumplimiento al primer punto del Orden del Día, los señores Miguel Amado, Pedro Roggero y José Marina comunican que se han acreditado todos los poderes de las entidades presentes, los que merecieron total aprobación, sin observaciones.",
        "En el segundo punto del Orden del Día, el señor Ripaldi comenta que se ha implementado una reforma en el sistema del cobro de las cuotas sociales: las mismas se actualizarán automáticamente, ya que se ha impuesto un sistema de actualización en base a las variaciones sufridas por el kilogramo de pan. Puesto a consideración, es aprobado por mayoría.",
        "En el tercer punto del Orden del Día se somete a consideración las reformas del estatuto de la Federación Industrial Panaderil de la Provincia de Buenos Aires. Finalmente, se designan dos asambleístas entre los presentes para que, junto con el Presidente y el Secretario, procedan a la firma de la presente acta."
      ],
      openLabel: "Cerrar acta",
      closedLabel: "Leer el acta completa"
    },

    centers: [
      { name: "Almirante Brown", address: "Amenedo 996 · (1846) Adrogué", phones: [{ label: "4294-4313", href: "+541142944313" }], president: "Cristian Malsenido" },
      { name: "Bahía Blanca", address: "Patricios 654 · (2000) Bahía Blanca", phones: [{ label: "0291-454-4844", href: "+542914544844" }], president: "Pedro Kripliaski" },
      { name: "Berazategui", address: "Calle 17 N° 5235 · (1884) Berazategui", phones: [{ label: "4216-0591", href: "+541142160591" }], president: "Máximo O. Fernández" },
      { name: "Esteban Echeverría", address: "Cervetti 105 · (1842) Monte Grande", phones: [{ label: "4284-2599", href: "+541142842599" }], president: "Ricardo Kler" },
      { name: "La Matanza", address: "Jujuy 3288 · (1754) San Justo", phones: [{ label: "4651-1264", href: "+541146511264" }, { label: "4484-8677", href: "+541144848677" }], president: "Emilio Majori" },
      { name: "Lanús", address: "Basavilbaso 1930 · (1824) Lanús Oeste", phones: [{ label: "4241-8065", href: "+541142418065" }], president: "Norberto Labaen" },
      { name: "Lomas de Zamora", address: "P. Lucena 555 · (1832) Lomas de Zamora", phones: [{ label: "4244-9424", href: "+541142449424" }], president: "Benito Siciliano" },
      { name: "Mar del Plata", address: "Garay 4038 · (7600) Mar del Plata", phones: [{ label: "0223 476-4125", href: "+542234764125" }], president: "Antonio Brion" },
      { name: "Merlo", address: "V. Loza 489 · (1722) Merlo", phones: [{ label: "0220-482-3230", href: "+542204823230" }], president: "Sergio Izzo" },
      { name: "Oeste", address: "R. del Uruguay 153 · (1708) Morón", phones: [{ label: "4629-3792", href: "+541146293792" }, { label: "4627-8729", href: "+541146278729" }], president: "Rodolfo Silva" },
      { name: "Olavarría", address: "Independencia 3245 · (7400) Olavarría", phones: [], president: "Daniel Ottino" },
      { name: "Quilmes", address: "G. Canaria 1159 · (1879) Quilmes", phones: [{ label: "4253-9647", href: "+541142539647" }], president: "Rubén Salvio" },
      { name: "San Fernando / Tigre", address: "Guido Spano 3999 · (1644) Victoria", phones: [{ label: "4714-5821", href: "+541147145821" }], president: "Gustavo Pastorino" },
      { name: "San Isidro", address: "Gorriti 632 · (1609) San Isidro", phones: [{ label: "4766-4014", href: "+541147664014" }], president: "Armando Rodríguez" },
      { name: "San Martín", address: "Ayacucho 2223 · (1650) San Martín", phones: [{ label: "4752-9328", href: "+541147529328" }], president: "Claudio Cova" },
      { name: "Tres de Febrero", address: "San Martín 2284 · (1678) Caseros", phones: [{ label: "4750-7687", href: "+541147507687" }], president: "Néstor López" },
      { name: "Vicente López", address: "Güemes 1452 · (1638) V. López", phones: [{ label: "4795-2303", href: "+541147952303" }], president: "Manuel Alcaine" }
    ],

    services: {
      label: "Servicios",
      title: "Herramientas concretas para el sector panadero.",
      lead: "Cinco ejes de trabajo para defender los intereses de la industria, acompañar a cada asociado y fortalecer el futuro de las panaderías bonaerenses.",
      items: [
        {
          icon: "chat",
          tone: "amber",
          layout: "wide",
          title: "Comunicación permanente con el asociado",
          description: "Atención permanente a los requerimientos y preocupaciones de nuestros asociados, encargándonos de los mismos en tiempo y forma."
        },
        {
          icon: "chart",
          tone: "sage",
          layout: "small",
          title: "Evaluación permanente del mercado",
          description: "Análisis del mercado panadero y de las situaciones que afectan a la industria, evaluando políticas que puedan beneficiar al sector."
        },
        {
          icon: "building",
          tone: "paper",
          layout: "small",
          title: "Reunión con autoridades",
          description: "Contacto y requerimientos ante autoridades nacionales, provinciales y municipales para que atiendan y traten la problemática panadera."
        },
        {
          icon: "bulb",
          tone: "dark",
          layout: "medium",
          title: "Asesoramiento y mejora de la industria",
          description: "Políticas de venta y marketing para mejorar la fidelización con el cliente, incorporando nuevas herramientas comerciales al negocio panadero."
        },
        {
          icon: "cap",
          tone: "copper",
          layout: "large",
          title: "Capacitación y nuevos productos",
          description: "Formación permanente e implementación de nuevos productos para diversificar la oferta y responder a la demanda del mercado."
        }
      ]
    },

    servicesCta: {
      label: "Asociate",
      title: "¿Querés que tu panadería forme parte de la Federación?",
      text: "La Secretaría atiende de lunes a viernes de 8.30 a 14 h.",
      cta: { label: "Hablemos", href: "#contacto" }
    },

    contact: {
      label: "Contacto",
      title: "Estamos para escucharte.",
      lead: "Escribinos por consultas, asociación o servicios. La Secretaría atiende de lunes a viernes de 8.30 a 14 h.",
      addressLines: ["Beguerestain 2037", "CP. B1868DJA · Avellaneda", "Pcia. de Buenos Aires"],
      addressShort: "Beguerestain 2037 · Avellaneda, Bs. As.",
      schedule: "Lunes a viernes de 8.30 a 14 h",
      scheduleLines: ["Lunes a viernes", "de 8.30 a 14 horas."],
      phones: [
        { name: "Raúl Santoandré", label: "+54 9 11 2172-0298", href: "+5491121720298" },
        { name: "Cristian Malsenido", label: "+54 9 11 5317-1307", href: "+5491153171307" }
      ],
      form: {
        title: "Formulario de contacto",
        note: "Los campos marcados con * son obligatorios.",
        demoNote: "Este formulario es una demostración: no envía datos a un servidor.",
        subjects: ["Consulta general", "Asociación a la Federación", "Servicios y asesoramiento", "Capacitación", "Prensa y comunicación"],
        submit: "Enviar mensaje"
      },
      info: {
        label: "La Federación",
        title: "Datos de contacto",
        addressTitle: "Nuestra sede",
        phonesTitle: "Teléfonos",
        scheduleTitle: "Horario de Secretaría",
        socialTitle: "Seguinos",
        socialNote: "Información institucional del sector."
      },
      map: {
        title: "Ubicación de la sede de FIPPBA en Avellaneda",
        src: "https://www.openstreetmap.org/export/embed.html?bbox=-58.3893%2C-34.6849%2C-58.3813%2C-34.6769&amp;layer=mapnik&amp;marker=-34.6808715%2C-58.3852738",
        linkLabel: "Abrir en Google Maps",
        linkHref: "https://www.google.com/maps/search/?api=1&query=Beguerestain+2037,+Avellaneda,+Buenos+Aires"
      }
    },

    socials: [
      {
        name: "Facebook",
        ariaLabel: "Facebook de FIPPBA",
        href: "https://www.facebook.com/seretaria.fippba.5",
        icon: "facebook"
      },
      {
        name: "Twitter",
        ariaLabel: "Twitter de FIPPBA",
        href: "https://twitter.com/fippbadigital",
        icon: "twitter"
      }
    ],

    footer: {
      description: "Representamos y acompañamos a la industria panadera de la Provincia de Buenos Aires desde 1952.",
      navTitle: "Navegación",
      contactTitle: "Contacto",
      socialTitle: "Seguinos",
      socialNote: "Información institucional del sector.",
      copyright: "Todos los derechos reservados.",
      legal: "Federación Industrial Panaderil de la Provincia de Buenos Aires."
    }
  };

  /* ---------------------------------------------------------
     Utilidades de render
     --------------------------------------------------------- */
  function pad(number) {
    return String(number).padStart(2, "0");
  }

  function renderSocialIcons(className) {
    return siteData.socials
      .map(function (social) {
        return '<a class="' + className + '" href="' + social.href + '" target="_blank" rel="noopener" aria-label="' + social.ariaLabel + '">' + ICONS[social.icon] + "</a>";
      })
      .join("");
  }

  function renderPhones(phones, className) {
    if (!phones.length) {
      return '<span class="' + className + " " + className + '--empty">Sin teléfono publicado</span>';
    }
    return phones
      .map(function (phone) {
        return '<a class="' + className + '" href="tel:' + phone.href + '">' + phone.label + "</a>";
      })
      .join('<span class="phone-separator" aria-hidden="true"> / </span>');
  }

  /* ---------------------------------------------------------
     Header
     --------------------------------------------------------- */
  function renderHeader() {
    var utilityMount = document.getElementById("utilityBarMount");
    var nav = document.getElementById("mainNav");
    var header = siteData.header;

    if (utilityMount) {
      utilityMount.innerHTML =
        '<div class="utility-bar">' +
          '<div class="container utility-bar__inner">' +
            '<p class="utility-bar__item">' + ICONS.pin + "<span>" + header.location + "</span></p>" +
            '<p class="utility-bar__center">' + header.orgLong + "</p>" +
            '<div class="utility-bar__social">' + renderSocialIcons("utility-social") + "</div>" +
          "</div>" +
        "</div>";
    }

    if (nav) {
      nav.innerHTML =
        '<p class="nav-panel__label">Menú</p>' +
        '<ul class="nav-list">' +
          siteData.navigation.map(function (item) {
            return '<li><a class="nav-link" href="' + item.href + '">' + item.label + "</a></li>";
          }).join("") +
        "</ul>" +
        '<a class="btn btn--dark btn--sm nav-cta" href="' + header.cta.href + '">' + header.cta.label + ICONS.arrow + "</a>" +
        '<div class="nav-panel__meta">' +
          '<p class="nav-panel__eyebrow">Sede institucional</p>' +
          "<p>" + header.location + "</p>" +
          "<p>" + siteData.contact.schedule + "</p>" +
          '<div class="nav-panel__social">' + renderSocialIcons("nav-panel__social-link") + "</div>" +
        "</div>";
    }
  }

  /* ---------------------------------------------------------
     Inicio · hero
     --------------------------------------------------------- */
  function renderHero() {
    var mount = document.getElementById("heroMount");
    if (!mount) return;
    var hero = siteData.hero;

    mount.innerHTML =
      '<div class="hero">' +
        '<div class="container hero__grid">' +
          '<div class="hero__copy reveal">' +
            '<p class="eyebrow">' + hero.eyebrow + "</p>" +
            '<h1 class="hero__title" id="hero-title">' + hero.title + "</h1>" +
            '<p class="hero__lead">' + hero.lead + "</p>" +
            '<div class="hero__actions">' +
              hero.actions.map(function (action) {
                return '<a class="btn btn--' + action.style + ' btn--lg" href="' + action.href + '">' + action.label + ICONS.arrow + "</a>";
              }).join("") +
            "</div>" +
            '<ul class="hero__tags">' +
              hero.tags.map(function (tag) {
                return "<li>" + tag + "</li>";
              }).join("") +
            "</ul>" +
          "</div>" +
          '<figure class="hero__visual reveal">' +
            '<img src="' + hero.image + '" alt="' + hero.imageAlt + '" width="1024" height="683" fetchpriority="high" />' +
            '<div class="hero__stamp"><span>' + hero.badgeLabel + "</span><strong>" + hero.badgeValue + "</strong></div>" +
            '<figcaption class="hero__overlay">' +
              "<strong>" + hero.overlayTitle + "</strong>" +
              "<p>" + hero.overlayText + "</p>" +
            "</figcaption>" +
          "</figure>" +
        "</div>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     Inicio · manifiesto + cita
     --------------------------------------------------------- */
  function renderHome() {
    var mount = document.getElementById("homeMount");
    if (!mount) return;
    var manifesto = siteData.manifesto;
    var quote = siteData.quote;

    mount.innerHTML =
      '<div class="home-layout">' +
        '<article class="manifesto-card reveal">' +
          '<p class="card-label">' + manifesto.label + "</p>" +
          '<h2 class="manifesto-card__title">' + manifesto.title + "</h2>" +
          manifesto.paragraphs.map(function (paragraph) {
            return '<p class="manifesto-card__text">' + paragraph + "</p>";
          }).join("") +
          '<p class="manifesto-card__meta">' + manifesto.meta + "</p>" +
        "</article>" +
        '<figure class="quote-card reveal">' +
          '<div class="quote-card__portrait">' +
            '<img src="' + quote.image + '" alt="' + quote.imageAlt + '" width="683" height="1024" loading="lazy" />' +
          "</div>" +
          '<div class="quote-card__body">' +
            '<p class="card-label">' + quote.label + "</p>" +
            '<blockquote><p>' + quote.text + "</p></blockquote>" +
          "</div>" +
          '<figcaption class="quote-card__author">' +
            "<strong>" + quote.name + "</strong>" +
            "<span>" + quote.role + "</span>" +
          "</figcaption>" +
        "</figure>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     Inicio · estadísticas
     --------------------------------------------------------- */
  function renderStats() {
    var mount = document.getElementById("statsMount");
    if (!mount) return;
    var stats = siteData.stats;

    mount.innerHTML =
      '<div class="stats-band">' +
        '<div class="container stats-band__inner">' +
          '<div class="stats-band__head">' +
            '<h2 class="stats-band__label" id="stats-title">' + stats.label + "</h2>" +
            '<p class="stats-band__note">' + stats.note + "</p>" +
          "</div>" +
          '<ul class="stats" aria-labelledby="stats-title">' +
            stats.items.map(function (stat) {
              var finalValue = stat.value + stat.suffix;
              return (
                "<li class=\"stat\">" +
                  '<span class="stat__num" data-count="' + stat.value + '" data-suffix="' + stat.suffix + '" aria-label="' + finalValue + '">0</span>' +
                  '<span class="stat__label">' + stat.label + "</span>" +
                "</li>"
              );
            }).join("") +
          "</ul>" +
        "</div>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     Inicio · vista previa de servicios
     --------------------------------------------------------- */
  function renderServicesPreview() {
    var mount = document.getElementById("servicesPreviewMount");
    if (!mount) return;
    var preview = siteData.servicesPreview;

    mount.innerHTML =
      '<div class="services-preview">' +
        '<div class="preview-intro reveal">' +
          '<p class="eyebrow">' + preview.label + "</p>" +
          '<h2 class="preview-title" id="preview-title">' + preview.title + "</h2>" +
          '<p class="preview-lead">' + preview.lead + "</p>" +
          '<a class="text-link" href="' + preview.linkHref + '">' + preview.linkLabel + ICONS.arrow + "</a>" +
        "</div>" +
        '<ol class="preview-list reveal" aria-label="Los cinco ejes de servicio">' +
          siteData.services.items.map(function (service, index) {
            return (
              "<li>" +
                '<a class="preview-item" href="#servicio-' + (index + 1) + '">' +
                  '<span class="preview-item__num" aria-hidden="true">' + pad(index + 1) + "</span>" +
                  '<span class="preview-item__title">' + service.title + "</span>" +
                  '<span class="preview-item__arrow" aria-hidden="true">' + ICONS.arrow + "</span>" +
                "</a>" +
              "</li>"
            );
          }).join("") +
        "</ol>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     Quiénes somos · introducción
     --------------------------------------------------------- */
  function renderAboutIntro() {
    var mount = document.getElementById("aboutIntroMount");
    if (!mount) return;
    var about = siteData.about;

    mount.innerHTML =
      '<div class="about-intro">' +
        '<figure class="about-photo reveal">' +
          '<img src="' + about.image + '" alt="' + about.imageAlt + '" width="1024" height="683" loading="lazy" />' +
          '<div class="about-photo__badge"><span>' + about.badgeLabel + "</span><strong>" + about.badgeValue + "</strong></div>" +
          '<figcaption><span>' + about.caption + "</span><span>" + about.credit + "</span></figcaption>" +
        "</figure>" +
        '<div class="about-copy reveal">' +
          '<p class="eyebrow">' + about.label + "</p>" +
          '<h2 class="about-title" id="about-title">' + about.title + "</h2>" +
          about.paragraphs.map(function (paragraph) {
            return "<p>" + paragraph + "</p>";
          }).join("") +
          '<a class="text-link" href="' + about.linkHref + '">' + about.linkLabel + ICONS.arrow + "</a>" +
        "</div>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     Quiénes somos · paneles
     --------------------------------------------------------- */
  function renderTeam() {
    return (
      '<div class="team-grid">' +
        siteData.team.map(function (person) {
          return (
            '<article class="person-card">' +
              '<div class="person-card__top">' +
                '<span class="person-card__monogram" aria-hidden="true">' + person.initials + "</span>" +
                '<span class="person-card__role">' + person.role + "</span>" +
              "</div>" +
              "<h4>" + person.name + "</h4>" +
              '<p class="person-card__city">' + person.city + "</p>" +
              '<p class="person-card__bio">' + person.bio + "</p>" +
            "</article>"
          );
        }).join("") +
      "</div>"
    );
  }

  function renderCommission() {
    var sequence = 0;
    var groups = siteData.commission.groups.map(function (group) {
      var rows = group.items.map(function (person) {
        sequence += 1;
        return (
          "<li>" +
            '<span class="commission-number" aria-hidden="true">' + pad(sequence) + "</span>" +
            '<span class="commission-meta">' +
              '<span class="commission-role">' + person.role + "</span>" +
              '<span class="commission-name">' + person.name + "</span>" +
            "</span>" +
            '<span class="commission-city">' + person.city + "</span>" +
          "</li>"
        );
      }).join("");

      return (
        '<div class="commission-group">' +
          "<h4>" + group.title + '<span aria-hidden="true">' + pad(group.items.length) + "</span></h4>" +
          '<ul class="commission-list">' + rows + "</ul>" +
        "</div>"
      );
    }).join("");

    return '<div class="commission-grid">' + groups + "</div>";
  }

  function renderHistory() {
    var history = siteData.history;
    return (
      '<div class="history-card">' +
        '<div class="history-year" aria-hidden="true">' + history.year + "</div>" +
        '<div class="history-content">' +
          '<p class="card-label">' + history.tag + "</p>" +
          "<h4>" + history.title + "</h4>" +
          '<div class="history-body">' +
            history.lead.map(function (paragraph) {
              return "<p>" + paragraph + "</p>";
            }).join("") +
            '<div class="history-more" id="historyMore" hidden>' +
              history.more.map(function (paragraph) {
                return "<p>" + paragraph + "</p>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<button class="link-btn history-toggle" id="historyToggle" type="button" aria-expanded="false" aria-controls="historyMore" data-open-label="' + history.openLabel + '" data-closed-label="' + history.closedLabel + '">' +
            '<span id="historyToggleText">' + history.closedLabel + "</span>" +
            ICONS.chevron +
          "</button>" +
        "</div>" +
      "</div>"
    );
  }

  function renderCenters() {
    return (
      '<div class="centers-grid">' +
        siteData.centers.map(function (center, index) {
          return (
            '<article class="center-card">' +
              '<span class="center-card__index" aria-hidden="true">' + pad(index + 1) + "</span>" +
              "<h4>" + center.name + "</h4>" +
              '<p class="center-card__address">' + center.address + "</p>" +
              '<p class="center-card__phones">' + renderPhones(center.phones, "center-card__phone") + "</p>" +
              '<p class="center-card__president"><span>Presidente:</span> ' + center.president + "</p>" +
            "</article>"
          );
        }).join("") +
      "</div>"
    );
  }

  function renderPanelContent(id) {
    if (id === "equipo") return renderTeam();
    if (id === "comision") return renderCommission();
    if (id === "historia") return renderHistory();
    if (id === "centros") return renderCenters();
    return "";
  }

  function renderAboutTabs() {
    var mount = document.getElementById("aboutTabsMount");
    if (!mount) return;
    var tabs = siteData.tabs;
    var initial = tabs.initial;

    var tabButtons = tabs.items.map(function (tab) {
      var selected = tab.id === initial;
      return (
        '<button class="tab" id="tab-' + tab.id + '" type="button" role="tab" aria-selected="' + selected + '" aria-controls="panel-' + tab.id + '" tabindex="' + (selected ? "0" : "-1") + '">' +
          tab.label +
        "</button>"
      );
    }).join("");

    var panels = tabs.items.map(function (tab) {
      var selected = tab.id === initial;
      return (
        '<div class="tab-panel' + (selected ? " is-active" : "") + '" id="panel-' + tab.id + '" role="tabpanel" aria-labelledby="tab-' + tab.id + '"' + (selected ? "" : " hidden") + ' tabindex="0">' +
          '<div class="panel-head">' +
            "<div>" +
              '<p class="card-label">' + tab.kicker + "</p>" +
              '<h3 class="panel-title">' + tab.title + "</h3>" +
            "</div>" +
            '<span class="panel-index" aria-hidden="true">' + pad(tabs.items.indexOf(tab) + 1) + "</span>" +
          "</div>" +
          (tab.intro ? '<p class="panel-intro">' + tab.intro + "</p>" : "") +
          renderPanelContent(tab.id) +
        "</div>"
      );
    }).join("");

    mount.innerHTML =
      '<div class="about-tabs reveal" id="about-tabs">' +
        '<div class="tabs" role="tablist" aria-label="' + tabs.label + '">' + tabButtons + "</div>" +
        '<div class="tab-panels">' + panels + "</div>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     Servicios
     --------------------------------------------------------- */
  function renderServices() {
    var mount = document.getElementById("servicesMount");
    if (!mount) return;
    var services = siteData.services;

    mount.innerHTML =
      '<div class="section-head">' +
        '<div class="section-head__main">' +
          '<p class="eyebrow">' + services.label + "</p>" +
          '<h2 class="section-title" id="services-title">' + services.title + "</h2>" +
        "</div>" +
        '<p class="section-head__lead">' + services.lead + "</p>" +
      "</div>" +
      '<div class="services-grid">' +
        services.items.map(function (service, index) {
          return (
            '<article class="service-card service-card--' + service.layout + ' service-card--' + service.tone + ' reveal" id="servicio-' + (index + 1) + '" aria-labelledby="service-title-' + (index + 1) + '">' +
              '<div class="service-card__top">' +
                '<span class="service-card__num" aria-hidden="true">' + pad(index + 1) + "</span>" +
                '<span class="service-card__icon" aria-hidden="true">' + ICONS[service.icon] + "</span>" +
              "</div>" +
              '<div class="service-card__body">' +
                '<h3 id="service-title-' + (index + 1) + '">' + service.title + "</h3>" +
                "<p>" + service.description + "</p>" +
              "</div>" +
            "</article>"
          );
        }).join("") +
      "</div>";
  }

  function renderServicesCta() {
    var mount = document.getElementById("servicesCtaMount");
    if (!mount) return;
    var cta = siteData.servicesCta;

    mount.innerHTML =
      '<div class="cta-band">' +
        '<div class="container cta-band__inner">' +
          "<div>" +
            '<p class="eyebrow eyebrow--light">' + cta.label + "</p>" +
            '<h2 class="cta-band__title" id="services-cta-title">' + cta.title + "</h2>" +
            '<p class="cta-band__text">' + cta.text + "</p>" +
          "</div>" +
          '<a class="btn btn--amber btn--lg" href="' + cta.cta.href + '">' + cta.cta.label + ICONS.arrow + "</a>" +
        "</div>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     Contacto
     --------------------------------------------------------- */
  function renderContact() {
    var mount = document.getElementById("contactMount");
    if (!mount) return;
    var contact = siteData.contact;
    var form = contact.form;
    var info = contact.info;

    var addressHtml = contact.addressLines.join("<br />");
    var scheduleHtml = contact.scheduleLines.join("<br />");
    var phoneLinks = contact.phones.map(function (phone) {
      return phone.name + ' · <a href="tel:' + phone.href + '">' + phone.label + "</a>";
    }).join("<br />");
    var socialLinks = siteData.socials.map(function (social) {
      return '<a href="' + social.href + '" target="_blank" rel="noopener">' + social.name + "</a>";
    }).join('<span class="social-separator" aria-hidden="true">·</span>');

    mount.innerHTML =
      '<div class="contact-head">' +
        '<div class="contact-head__main">' +
          '<p class="eyebrow">' + contact.label + "</p>" +
          '<h2 class="section-title" id="contact-title">' + contact.title + "</h2>" +
        "</div>" +
        '<p class="contact-head__lead">' + contact.lead + "</p>" +
      "</div>" +
      '<div class="contact-grid">' +
        '<form class="contact-form reveal" id="contactForm" aria-labelledby="contact-form-title" novalidate>' +
          '<div class="form-head">' +
            '<h3 id="contact-form-title">' + form.title + "</h3>" +
            '<p class="form-note">' + form.note + "</p>" +
          "</div>" +
          '<div class="form-row">' +
            '<div class="field">' +
              '<label for="nombre">Nombre <span class="req" aria-hidden="true">*</span></label>' +
              '<input type="text" id="nombre" name="nombre" autocomplete="name" placeholder="Tu nombre y apellido" required aria-describedby="nombre-error" />' +
              '<small class="field__error" id="nombre-error" data-error-for="nombre" aria-live="polite"></small>' +
            "</div>" +
            '<div class="field">' +
              '<label for="email">Correo electrónico <span class="req" aria-hidden="true">*</span></label>' +
              '<input type="email" id="email" name="email" autocomplete="email" placeholder="nombre@correo.com" required aria-describedby="email-error" />' +
              '<small class="field__error" id="email-error" data-error-for="email" aria-live="polite"></small>' +
            "</div>" +
          "</div>" +
          '<div class="form-row">' +
            '<div class="field">' +
              '<label for="telefono">Teléfono</label>' +
              '<input type="tel" id="telefono" name="telefono" autocomplete="tel" placeholder="Código de área + número" />' +
            "</div>" +
            '<div class="field">' +
              '<label for="asunto">Asunto</label>' +
              '<select id="asunto" name="asunto">' +
                '<option value="">Seleccioná una opción</option>' +
                form.subjects.map(function (subject) {
                  return '<option value="' + subject + '">' + subject + "</option>";
                }).join("") +
              "</select>" +
            "</div>" +
          "</div>" +
          '<div class="field">' +
            '<label for="mensaje">Mensaje <span class="req" aria-hidden="true">*</span></label>' +
            '<textarea id="mensaje" name="mensaje" rows="5" placeholder="Contanos en qué podemos ayudarte" required aria-describedby="mensaje-error"></textarea>' +
            '<small class="field__error" id="mensaje-error" data-error-for="mensaje" aria-live="polite"></small>' +
          "</div>" +
          '<button type="submit" class="btn btn--dark btn--lg btn--block">' + form.submit + ICONS.send + "</button>" +
          '<p class="form-status" id="formStatus" role="status" aria-live="polite"></p>' +
          '<p class="form-demo">' + form.demoNote + "</p>" +
        "</form>" +
        '<div class="contact-card reveal" aria-labelledby="contact-info-title">' +
          '<p class="card-label">' + info.label + "</p>" +
          '<h3 id="contact-info-title">' + info.title + "</h3>" +
          '<ul class="contact-list">' +
            "<li>" +
              '<span class="contact-icon" aria-hidden="true">' + ICONS.pin + "</span>" +
              '<div><span class="contact-item__label">' + info.addressTitle + '</span><p class="contact-item__value">' + addressHtml + "</p></div>" +
            "</li>" +
            "<li>" +
              '<span class="contact-icon" aria-hidden="true">' + ICONS.phone + "</span>" +
              '<div><span class="contact-item__label">' + info.phonesTitle + '</span><p class="contact-item__value">' + phoneLinks + "</p></div>" +
            "</li>" +
            "<li>" +
              '<span class="contact-icon" aria-hidden="true">' + ICONS.clock + "</span>" +
              '<div><span class="contact-item__label">' + info.scheduleTitle + '</span><p class="contact-item__value">' + scheduleHtml + "</p></div>" +
            "</li>" +
            "<li>" +
              '<span class="contact-icon" aria-hidden="true">' + ICONS.bell + "</span>" +
              '<div><span class="contact-item__label">' + info.socialTitle + '</span><p class="contact-item__value contact-socials">' + socialLinks + "</p></div>" +
            "</li>" +
          "</ul>" +
          '<p class="contact-card__note">' + info.socialNote + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="map-card reveal">' +
        '<div class="map-card__head">' +
          '<p class="card-label">Ubicación</p>' +
          '<a class="text-link" href="' + contact.map.linkHref + '" target="_blank" rel="noopener">' + contact.map.linkLabel + ICONS.arrowUpRight + "</a>" +
        "</div>" +
        '<div class="map-card__frame">' +
          '<iframe title="' + contact.map.title + '" src="' + contact.map.src + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        "</div>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     Footer
     --------------------------------------------------------- */
  function renderFooter() {
    var footer = document.getElementById("siteFooter");
    if (!footer) return;
    var data = siteData.footer;
    var contact = siteData.contact;
    var header = siteData.header;
    var year = new Date().getFullYear();
    var addressHtml = contact.addressLines.join("<br />");
    var phoneLinks = contact.phones.map(function (phone) {
      return '<a href="tel:' + phone.href + '">' + phone.label + "</a>";
    }).join("<br />");

    footer.innerHTML =
      '<div class="container footer-inner">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="brand brand--footer" href="#inicio" aria-label="FIPPBA, ir al inicio">' +
              '<span class="brand__mark">' +
                '<img src="fippbalogo.png" alt="Logo de FIPPBA" width="64" height="64" loading="lazy" />' +
              "</span>" +
              '<span class="brand__text">' +
                "<strong>FIPPBA</strong>" +
                "<small>" + header.orgShort + "</small>" +
              "</span>" +
            "</a>" +
            '<p class="footer-brand__description">' + data.description + "</p>" +
            '<p class="footer-brand__place">' + header.location + "</p>" +
          "</div>" +
          '<nav class="footer-nav" aria-labelledby="footer-nav-title">' +
            '<h2 id="footer-nav-title">' + data.navTitle + "</h2>" +
            "<ul>" +
              siteData.navigation.map(function (item) {
                return '<li><a href="' + item.href + '">' + item.label + "</a></li>";
              }).join("") +
            "</ul>" +
          "</nav>" +
          '<div class="footer-contact">' +
            "<h2>" + data.contactTitle + "</h2>" +
            "<p>" + addressHtml + "</p>" +
            '<p class="footer-contact__phones">' + phoneLinks + "</p>" +
            '<p class="footer-contact__schedule">' + contact.schedule + "</p>" +
          "</div>" +
          '<div class="footer-social">' +
            "<h2>" + data.socialTitle + "</h2>" +
            '<div class="footer-social__links">' + renderSocialIcons("footer-social__link") + "</div>" +
            '<p class="footer-social__note">' + data.socialNote + "</p>" +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<p>© <span id=\"year\">" + year + "</span> FIPPBA · " + data.copyright + "</p>" +
          "<p>" + data.legal + "</p>" +
        "</div>" +
        '<p class="footer-wordmark" aria-hidden="true">FIPPBA</p>' +
      "</div>";
  }

  /* ---------------------------------------------------------
     Navegación, header y menú mobile
     --------------------------------------------------------- */
  function initNavigation() {
    var header = document.querySelector(".site-header");
    var nav = document.getElementById("mainNav");
    var navToggle = document.getElementById("navToggle");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    var sections = siteData.navigation
      .map(function (item) {
        return document.querySelector(item.href);
      })
      .filter(Boolean);
    var mobileBreakpoint = 960;
    var ticking = false;

    function isMobile() {
      return window.innerWidth <= mobileBreakpoint;
    }

    function getHeaderHeight() {
      return header ? header.getBoundingClientRect().height : 0;
    }

    function updateActiveLink() {
      if (!sections.length || !navLinks.length) return;
      var marker = window.scrollY + getHeaderHeight() + 36;
      var current = sections[0];

      sections.forEach(function (section) {
        if (section.offsetTop <= marker) current = section;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
      }

      navLinks.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + current.id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
      ticking = false;
    }

    function requestActiveUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveLink);
      }
    }

    function onScroll() {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 16);
      requestActiveUpdate();
    }

    if (nav && navToggle) {
      var menuOpen = false;

      function setMenu(open, returnFocus) {
        menuOpen = open && isMobile();
        nav.classList.toggle("is-open", menuOpen);
        document.body.classList.toggle("nav-open", menuOpen);
        navToggle.setAttribute("aria-expanded", String(menuOpen));
        navToggle.setAttribute("aria-label", menuOpen ? "Cerrar menú" : "Abrir menú");

        if (menuOpen) {
          var focusFirstLink = function () {
            var firstLink = nav.querySelector("a");
            if (firstLink) firstLink.focus();
          };
          focusFirstLink();
          window.requestAnimationFrame(focusFirstLink);
        } else if (returnFocus) {
          navToggle.focus();
        }
      }

      navToggle.addEventListener("click", function () {
        setMenu(!menuOpen, false);
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          if (menuOpen) setMenu(false, false);
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menuOpen) {
          setMenu(false, true);
        }
      });

      document.addEventListener("click", function (event) {
        if (!menuOpen) return;
        if (nav.contains(event.target) || navToggle.contains(event.target)) return;
        setMenu(false, false);
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > mobileBreakpoint && menuOpen) {
          setMenu(false, false);
        }
      });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", requestActiveUpdate);
  }

  /* ---------------------------------------------------------
     Tabs accesibles de Quiénes somos
     --------------------------------------------------------- */
  function initTabs() {
    var tablist = document.querySelector("#aboutTabsMount [role=\"tablist\"]");
    if (!tablist) return;
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    function activateTab(tab, focus) {
      tabs.forEach(function (item) {
        var selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.setAttribute("tabindex", selected ? "0" : "-1");
        item.classList.toggle("is-active", selected);

        var panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) {
          panel.hidden = !selected;
          panel.classList.toggle("is-active", selected);
        }
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(tab, false);
      });

      tab.addEventListener("keydown", function (event) {
        var target = null;

        if (event.key === "ArrowRight") target = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft") target = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") target = tabs[0];
        if (event.key === "End") target = tabs[tabs.length - 1];

        if (target) {
          event.preventDefault();
          activateTab(target, true);
        }
      });
    });
  }

  /* ---------------------------------------------------------
     Historia expandible
     --------------------------------------------------------- */
  function initHistory() {
    var toggle = document.getElementById("historyToggle");
    var more = document.getElementById("historyMore");
    var label = document.getElementById("historyToggleText");
    if (!toggle || !more) return;

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      more.hidden = expanded;
      toggle.classList.toggle("is-open", !expanded);
      if (label) {
        label.textContent = expanded ? toggle.getAttribute("data-closed-label") : toggle.getAttribute("data-open-label");
      }
    });
  }

  /* ---------------------------------------------------------
     Contadores
     --------------------------------------------------------- */
  function initCounters() {
    var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
    if (!counters.length) return;

    function setFinal(counter) {
      counter.textContent = counter.getAttribute("data-count") + (counter.getAttribute("data-suffix") || "");
    }

    function animateCounter(counter) {
      var target = parseInt(counter.getAttribute("data-count"), 10) || 0;
      var suffix = counter.getAttribute("data-suffix") || "";
      var duration = 1400;
      var start = null;

      function frame(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) window.requestAnimationFrame(frame);
      }
      window.requestAnimationFrame(frame);
    }

    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
      counters.forEach(setFinal);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  /* ---------------------------------------------------------
     Aparición suave
     --------------------------------------------------------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!items.length) return;

    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  /* ---------------------------------------------------------
     Formulario de contacto (simulación sin backend)
     --------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById("contactForm");
    var status = document.getElementById("formStatus");
    if (!form || !status) return;

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var requiredIds = ["nombre", "email", "mensaje"];

    function getError(input) {
      return document.getElementById(input.id + "-error");
    }

    function setFieldError(input, message) {
      var field = input.closest(".field");
      var error = getError(input);
      if (field) field.classList.toggle("is-invalid", Boolean(message));
      if (error) error.textContent = message || "";
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function validateField(input) {
      var value = input.value.trim();

      if (input.id === "nombre") {
        var nameValid = value.length >= 2;
        setFieldError(input, nameValid ? "" : "Ingresá tu nombre.");
        return nameValid;
      }

      if (input.id === "email") {
        var emailValid = emailPattern.test(value);
        setFieldError(input, emailValid ? "" : "Ingresá un correo electrónico válido.");
        return emailValid;
      }

      if (input.id === "mensaje") {
        var messageValid = value.length >= 10;
        setFieldError(input, messageValid ? "" : "Contanos brevemente tu consulta (mínimo 10 caracteres).");
        return messageValid;
      }

      return true;
    }

    requiredIds.forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;

      input.addEventListener("blur", function () {
        if (input.value.trim() !== "") validateField(input);
      });

      input.addEventListener("input", function () {
        var field = input.closest(".field");
        if (field && field.classList.contains("is-invalid")) validateField(input);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var valid = true;
      var firstInvalid = null;

      requiredIds.forEach(function (id) {
        var input = document.getElementById(id);
        if (!input) return;
        var ok = validateField(input);
        if (!ok && !firstInvalid) firstInvalid = input;
        if (!ok) valid = false;
      });

      if (!valid) {
        status.textContent = "Revisá los campos marcados para poder enviar tu mensaje.";
        status.className = "form-status is-error";
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      status.textContent = "¡Gracias por escribirnos! La consulta fue procesada correctamente en esta demostración.";
      status.className = "form-status is-success";
      form.reset();

      requiredIds.forEach(function (id) {
        var input = document.getElementById(id);
        if (input) setFieldError(input, "");
      });
    });
  }

  /* ---------------------------------------------------------
     Volver arriba
     --------------------------------------------------------- */
  function initToTop() {
    var button = document.getElementById("toTop");
    if (!button) return;

    window.addEventListener(
      "scroll",
      function () {
        button.classList.toggle("is-visible", window.scrollY > 620);
      },
      { passive: true }
    );

    button.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
    });
  }

  /* ---------------------------------------------------------
     Inicio
     --------------------------------------------------------- */
  function init() {
    renderHeader();
    renderHero();
    renderHome();
    renderStats();
    renderServicesPreview();
    renderAboutIntro();
    renderAboutTabs();
    renderServices();
    renderServicesCta();
    renderContact();
    renderFooter();

    initNavigation();
    initTabs();
    initHistory();
    initCounters();
    initReveal();
    initContactForm();
    initToTop();
  }

  init();
})();
