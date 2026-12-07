// Contenido local del sitio. Es el respaldo cuando WordPress aún no está conectado (ver src/lib/wp.js).

export const site = {
  name: 'Nelco SpA',
  url: 'https://www.nelcospa.cl',
  email: 'nicole.contreras@nelcospa.cl',
  // Teléfono / WhatsApp en formato internacional sin "+", ej. '56912345678'. Vacío = no se muestra.
  phone: '56974514718',
  phoneLabel: '+56 9 7451 4718',
  instagram: 'https://www.instagram.com/nelco_spa/',
  nelparts: 'https://nelparts.cl/',
  facebook: 'https://www.facebook.com/profile.php?id=100091550224403',
  address: {
    street: 'Avenida Isidoro Dubournais Nº 1140',
    commune: 'El Quisco',
  },
  designer: { name: 'DiseñoPaginas.cl', url: 'https://diseñopaginas.cl' },
  title: 'Nelco SpA | Movimiento de tierras, venta de áridos y arriendo de maquinaria',
  description:
    'Nelco SpA: transporte, movimiento de tierras, venta de áridos y arriendo de maquinaria y camiones aljibe (excavadoras, retroexcavadoras, camiones tolva y aljibe). El Quisco y Melipilla, Región Metropolitana y Región de Valparaíso.',
};

export const hero = {
  eyebrow: 'El Quisco y Melipilla',
  title: 'Movimiento de tierras y áridos para tu obra.',
  lead: 'Transporte, venta de áridos y arriendo de maquinaria pesada. Atendemos obras en la Región Metropolitana y la Región de Valparaíso.',
  points: ['Movimiento de tierras', 'Venta de áridos', 'Arriendo de maquinaria'],
};

// Fotos del slider del hero (1920x960). "pos" = object-position para móviles.
export const heroSlides = [
  { src: '/assets/img/obra/scania-azul-cargador.webp', alt: 'Camión Scania azul cargado por un cargador frontal Komatsu WA250 en la planta de áridos de Nelco', pos: '70% 92%' },
  { src: '/assets/img/hero-cargador-scania.webp', alt: 'Cargador frontal y camión Scania en la planta de áridos de Nelco', pos: '62% center' },
  { src: '/assets/img/hero-camiones-planta.webp', alt: 'Camiones tolva cargando áridos con cargador frontal en planta', pos: '68% center' },
  { src: '/assets/img/hero-planta-excavadora.webp', alt: 'Excavadora, cargador y planta de áridos en faena de movimiento de tierras', pos: '58% center' },
];

// "icon" referencia un ícono en src/components/Icon.astro
export const servicios = [
  {
    slug: 'movimiento-de-tierras',
    icon: 'tierras',
    image: '/assets/img/obra/komatsu-cargando-camion.webp',
    imageAlt: 'Excavadora Komatsu PC210 cargando un camión tolva Scania en faena de movimiento de tierras',
    title: 'Movimiento de tierras',
    text: 'Excavación, nivelación, carga y traslado de material para loteos, construcción, caminos y faenas. Equipos y camiones propios coordinados por un mismo equipo.',
  },
  {
    slug: 'venta-de-aridos',
    icon: 'aridos',
    image: '/assets/img/obra/scania-rojo-planta.webp',
    imageAlt: 'Camión Scania rojo frente a la planta de áridos y acopios de material',
    title: 'Venta de áridos',
    text: 'Arena negra, gravilla 3/4 y 3/8, maicillo, bolón, ripio, base estabilizada y polvo roca para construcción y obras, con despacho desde nuestra planta en Melipilla.',
  },
  {
    slug: 'arriendo-de-maquinaria',
    icon: 'maquinaria',
    image: '/assets/img/obra/scania-cama-baja-excavadora.webp',
    imageAlt: 'Camión Scania con cama baja trasladando una excavadora Komatsu',
    title: 'Arriendo de maquinaria',
    text: 'Excavadoras, retroexcavadoras, camiones tolva y camiones aljibe para el plazo que tu proyecto necesite. Pide tu cotización.',
  },
  {
    slug: 'arriendo-de-camion-aljibe',
    icon: 'maquinaria',
    image: '/assets/img/obra/flota-scania-noche.webp',
    imageAlt: 'Camiones de la flota de Nelco listos para salir a faena',
    title: 'Arriendo de camión aljibe',
    text: 'Camiones aljibe para abastecimiento de agua en obras, humectación de caminos y control de polvo en faenas.',
  },
];

export const flota = [
  { slug: 'excavadoras', title: 'Excavadoras', text: 'Excavación, zanjas, carga de material.' },
  { slug: 'retroexcavadoras', title: 'Retroexcavadoras', text: 'Trabajos versátiles en espacios acotados.' },
  { slug: 'camiones-tolva', title: 'Camiones tolva', text: 'Traslado de áridos y material de excavación.' },
  { slug: 'camiones-aljibe', title: 'Camiones aljibe', text: 'Transporte de agua para obra y control de polvo.' },
];

export const ubicaciones = {
  intro: 'Operamos en la Región Metropolitana y la Región de Valparaíso.',
  matriz: {
    title: 'Casa matriz',
    lines: ['Avenida Isidoro Dubournais Nº 1140', 'El Quisco'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Avenida+Isidoro+Dubournais+1140+El+Quisco',
  },
  planta: {
    title: 'Sucursal planta de áridos',
    lines: ['Comuna de Melipilla', 'Región Metropolitana'],
    note: 'Consulta por la ubicación exacta y horarios de retiro al cotizar.',
  },
};

export const nosotros = {
  title: 'Transporte, logística y comercialización de materiales',
  paragraphs: [
    'Somos una empresa especializada en transporte, logística y comercialización de materiales, comprometida con entregar soluciones eficientes, seguras y oportunas a nuestros clientes. Contamos con experiencia en el abastecimiento, distribución y traslado de diversos productos, adaptándonos a los requerimientos de cada proyecto con altos estándares de calidad y responsabilidad.',
    'Nuestro equipo trabaja con profesionalismo y dedicación para garantizar un servicio confiable, optimizando los procesos operacionales y asegurando el cumplimiento de los plazos comprometidos. Buscamos construir relaciones comerciales de largo plazo basadas en la confianza, la transparencia y la excelencia en el servicio.',
  ],
  pilares: [
    {
      title: 'Nuestra Misión',
      text: 'Nuestra misión es entregar soluciones integrales en el servicio de transporte, arriendo de maquinaria y suministro de áridos de acuerdo con la necesidad del cliente, adaptándonos a cada proyecto respaldado por un equipo comprometido con la calidad, la responsabilidad y la satisfacción de nuestros clientes.',
    },
    {
      title: 'Nuestra Visión',
      text: 'Ser una empresa líder y reconocida en la prestación de servicios de transporte, arriendo de maquinaria y comercialización de áridos, destacando por nuestra excelencia operativa, confiabilidad y compromiso con el desarrollo sostenible de nuestros clientes y comunidades.',
    },
    {
      title: 'Nuestros Valores',
      text: 'Compromiso, Responsabilidad, Seguridad, Calidad, Integridad y Orientación al Cliente, valores que guían nuestro trabajo diario y nos permiten entregar soluciones confiables. Cumplimos con cada proyecto y requerimiento, entregando un servicio confiable y oportuno.',
    },
  ],
};

// Detalle por servicio (páginas /servicios/<slug>/)
export const servicioDetalle = {
  'movimiento-de-tierras': {
    seoTitle: 'Movimiento de tierras en El Quisco y Región Metropolitana | Nelco SpA',
    seoDescription: 'Movimiento de tierras: excavación, nivelación, carga y traslado de material con maquinaria y camiones propios. Nelco SpA, El Quisco.',
    lead: 'Excavación, nivelación, carga y traslado de material para tu obra, con maquinaria y camiones coordinados por un mismo equipo.',
    image: '/assets/img/hero-planta-excavadora.webp',
    imageAlt: 'Excavadora y cargador trabajando en una faena de movimiento de tierras',
    body: [
      'En Nelco SpA ejecutamos trabajos de movimiento de tierras para obras de construcción, loteos, caminos y faenas. Trabajamos con excavadoras, retroexcavadoras y camiones de nuestra flota, de modo que el movimiento y el traslado del material se coordinan en un solo lugar.',
      'Atendemos obras en la Región Metropolitana y la Región de Valparaíso.',
    ],
    fotos: [
      { src: '/assets/img/obra/komatsu-cargando-scania-96.webp', alt: 'Excavadora Komatsu PC210 cargando tierra en el camión tolva Scania 96' },
      { src: '/assets/img/obra/scania-540-komatsu-tajo.webp', alt: 'Camión Scania G540 y excavadora Komatsu PC210 en faena de excavación' },
      { src: '/assets/img/obra/komatsu-cargando-camion.webp', alt: 'Excavadora Komatsu PC210 cargando un camión tolva en faena' },
      { src: '/assets/img/obra/patio-aridos-aereo.webp', alt: 'Vista del patio de áridos con excavadora, cargador y camiones' },
      { src: '/assets/img/obra/scania-cama-baja-excavadora.webp', alt: 'Camión Scania con cama baja trasladando una excavadora Komatsu' },
      { src: '/assets/img/obra/wa-scania-blanco-camino.webp', alt: 'Camión Scania trasladando material en un camino de obra' },
      { src: '/assets/img/galeria/g2-camiones-planta.webp', alt: 'Cargador frontal cargando camiones tolva en la planta' },
      { src: '/assets/img/obra/scania-azul-cargador.webp', alt: 'Cargador frontal Komatsu WA250 cargando un camión Scania azul' },
    ],
    bullets: [
      'Excavación y nivelación de terrenos',
      'Carga de material en camiones tolva',
      'Traslado de material y áridos',
      'Maquinaria y camiones de flota propia',
    ],
  },
  'venta-de-aridos': {
    seoTitle: 'Venta de áridos: arena, gravilla, maicillo, ripio y base estabilizada | Nelco SpA',
    seoDescription: 'Venta de áridos en El Quisco, Melipilla y alrededores: arena negra, gravilla 3/4, gravilla 3/8, maicillo, bolón, ripio, base estabilizada y polvo roca, con despacho en camión tolva. Cotiza con Nelco SpA.',
    lead: 'Arena negra, gravillas, maicillo, bolón, ripio, base estabilizada y polvo roca, con planta en Melipilla y despacho a tu obra en camión tolva.',
    image: '/assets/img/hero-camiones-planta.webp',
    imageAlt: 'Camiones tolva cargando áridos en la planta de Nelco',
    body: [
      'En Nelco SpA vendemos áridos para construcción, obras civiles, paisajismo y proyectos particulares desde nuestra planta en la comuna de Melipilla. Trabajamos con arena negra, gravilla 3/4, gravilla 3/8, maicillo, bolón, ripio, base estabilizada y polvo roca.',
      'Como también somos una empresa de transporte, coordinamos el despacho del material en nuestros propios camiones tolva a obras de la Región Metropolitana y la Región de Valparaíso, incluyendo El Quisco, Melipilla y el litoral central.',
      'Para cotizar, cuéntanos qué árido necesitas, la cantidad aproximada en metros cúbicos y la ubicación de tu obra. Te confirmamos disponibilidad, precio y plazo de entrega.',
    ],
    tipos: [
      {
        nombre: 'Arena negra',
        medida: 'Grano fino',
        texto: 'Arena de grano fino a medio, de uso general en la construcción. Es la base para preparar hormigones, morteros y estucos.',
        usos: ['Hormigones', 'Morteros y pegas', 'Estucos', 'Radieres'],
      },
      {
        nombre: 'Gravilla 3/4',
        medida: 'Hasta 3/4" (≈ 19 mm)',
        texto: 'Gravilla de tamaño medio, la más usada para hormigón en obra. También sirve como capa drenante y base de terreno.',
        usos: ['Hormigón para fundaciones y losas', 'Drenajes', 'Bases y rellenos'],
      },
      {
        nombre: 'Gravilla 3/8',
        medida: 'Hasta 3/8" (≈ 10 mm)',
        texto: 'Gravilla de grano más fino, ideal para hormigones de menor espesor y terminaciones. Muy usada también en jardines y accesos.',
        usos: ['Radieres y sobrelosas', 'Hormigón fino', 'Jardines y accesos'],
      },
      {
        nombre: 'Maicillo',
        medida: 'Material compactable',
        texto: 'Árido fino que al humedecerse y compactarse forma una superficie firme. Es la opción clásica para senderos, patios y estacionamientos.',
        usos: ['Senderos y patios', 'Estacionamientos', 'Bases de caminos'],
      },
      {
        nombre: 'Bolón',
        medida: 'Piedra de gran tamaño',
        texto: 'Piedra de río de gran tamaño, para trabajos que requieren volumen y resistencia, y también para paisajismo.',
        usos: ['Muros y gaviones', 'Hormigón ciclópeo', 'Contención y drenaje', 'Paisajismo'],
      },
      {
        nombre: 'Ripio',
        medida: 'Árido grueso',
        texto: 'Mezcla de piedra y arena sin seleccionar, resistente y económica. Se usa para rellenos, bases de caminos y mejoramiento de terrenos.',
        usos: ['Rellenos', 'Caminos y accesos', 'Mejoramiento de terreno'],
      },
      {
        nombre: 'Base estabilizada',
        medida: 'Material para bases',
        texto: 'Mezcla graduada de grava, arena y finos que se compacta formando una capa firme y estable. Es la base para pavimentos, radieres y caminos.',
        usos: ['Bases de pavimentos', 'Caminos y estacionamientos', 'Sub-base de radieres'],
      },
      {
        nombre: 'Polvo roca',
        medida: 'Grano muy fino',
        texto: 'Material fino que resulta del chancado de roca. Compacta muy bien y se usa para nivelar, rellenar juntas y como cama de apoyo.',
        usos: ['Nivelación', 'Cama de adoquines', 'Relleno de juntas'],
      },
    ],
    fotos: [
      { src: '/assets/img/obra/scania-rojo-cargador.webp', alt: 'Camión tolva Scania rojo y cargador frontal en la planta de áridos' },
      { src: '/assets/img/obra/wa-scania-rojo-planta.webp', alt: 'Camión Scania rojo en la planta de áridos' },
      { src: '/assets/img/galeria/g3-planta-excavadora.webp', alt: 'Planta clasificadora de áridos en operación' },
      { src: '/assets/img/obra/scania-azul-cargador.webp', alt: 'Cargador frontal Komatsu WA250 cargando un camión Scania azul' },
      { src: '/assets/img/obra/cargador-wa270-scania-rojo.webp', alt: 'Cargador Komatsu WA270 cargando áridos en un camión Scania rojo' },
      { src: '/assets/img/galeria/g2-camiones-planta.webp', alt: 'Cargador frontal cargando camiones tolva en la planta' },
      { src: '/assets/img/obra/scania-rojo-planta.webp', alt: 'Camión Scania rojo frente a la planta de áridos' },
      { src: '/assets/img/galeria/g1-cargador-scania.webp', alt: 'Cargador frontal y camión Scania junto a los acopios' },
    ],
    bullets: [
      'Arena negra, gravillas 3/4 y 3/8, maicillo y bolón',
      'Ripio, base estabilizada y polvo roca',
      'Planta de áridos en Melipilla',
      'Despacho en camiones tolva propios',
      'Venta para obras, empresas y particulares',
    ],
  },
  'arriendo-de-maquinaria': {
    seoTitle: 'Arriendo de maquinaria en El Quisco | Excavadoras y camiones | Nelco SpA',
    seoDescription: 'Arriendo de excavadoras, retroexcavadoras, camiones tolva y camiones aljibe. Nelco SpA, El Quisco y Melipilla.',
    lead: 'Excavadoras, retroexcavadoras, camiones tolva y camiones aljibe para el plazo que tu proyecto necesite.',
    image: '/assets/img/hero-cargador-scania.webp',
    imageAlt: 'Cargador frontal y camión de la flota de Nelco',
    body: [
      'Arrendamos maquinaria y camiones de nuestra flota para obras y faenas. Cuéntanos qué trabajo vas a hacer, dónde y por cuánto tiempo, y te proponemos el equipo adecuado.',
    ],
    fotos: [
      { src: '/assets/img/obra/scania-cama-baja-excavadora.webp', alt: 'Camión Scania con cama baja trasladando una excavadora Komatsu' },
      { src: '/assets/img/obra/flota-scania-noche.webp', alt: 'Flota de camiones tolva Scania de Nelco al atardecer' },
      { src: '/assets/img/galeria/g4-flota-scania.webp', alt: 'Flota de camiones Scania de Nelco en ruta' },
      { src: '/assets/img/obra/komatsu-cargando-camion.webp', alt: 'Excavadora Komatsu PC210 cargando un camión tolva en faena' },
      { src: '/assets/img/obra/scania-540-komatsu-tajo.webp', alt: 'Camión Scania G540 y excavadora Komatsu PC210 en faena de excavación' },
      { src: '/assets/img/galeria/g1-cargador-scania.webp', alt: 'Cargador frontal y camión Scania junto a los acopios' },
      { src: '/assets/img/obra/wa-scania-blanco-camino.webp', alt: 'Camión Scania trasladando material en un camino de obra' },
      { src: '/assets/img/obra/scania-rojo-cargador.webp', alt: 'Camión tolva Scania rojo y cargador frontal en la planta de áridos' },
    ],
    bullets: [
      'Excavadoras',
      'Retroexcavadoras',
      'Camiones tolva',
      'Camiones aljibe',
    ],
  },
  'arriendo-de-camion-aljibe': {
    seoTitle: 'Arriendo de camión aljibe en El Quisco y Melipilla | Nelco SpA',
    seoDescription: 'Arriendo de camión aljibe para abastecimiento de agua en obras, humectación de caminos y control de polvo. Región Metropolitana y Región de Valparaíso. Cotiza con Nelco SpA.',
    lead: 'Camiones aljibe para llevar agua a tu obra, humectar caminos y controlar el polvo en faenas.',
    image: '/assets/img/obra/flota-scania-noche.webp',
    imageAlt: 'Camiones de la flota de Nelco listos para salir a faena',
    body: [
      'En Nelco SpA arrendamos camiones aljibe para obras de construcción, faenas de movimiento de tierras, caminos y proyectos que necesitan agua en terreno. El camión llega con conductor y se coordina según el plazo y el volumen que requiera tu proyecto.',
      'El agua es clave para compactar rellenos y bases, mantener humectados los caminos de obra y cumplir con el control de polvo exigido en faenas. Atendemos la Región Metropolitana y la Región de Valparaíso.',
      'Para cotizar, cuéntanos dónde está la obra, qué uso le darás al agua y por cuánto tiempo necesitas el camión.',
    ],
    bullets: [
      'Abastecimiento de agua en obras',
      'Humectación de caminos y control de polvo',
      'Riego para compactación de rellenos y bases',
      'Arriendo por día, semana o por viaje',
    ],
  },
};

// Mosaico "En terreno" de la portada
export const enTerreno = {
  eyebrow: 'En terreno',
  title: 'Nuestra flota, trabajando',
  text: 'Camiones, excavadoras y cargadores propios, en faenas y en nuestra planta de áridos.',
  fotos: [
    { src: '/assets/img/obra/komatsu-cargando-camion.webp', alt: 'Excavadora Komatsu PC210 cargando un camión tolva Scania', cap: 'Movimiento de tierras', href: '/servicios/movimiento-de-tierras/' },
    { src: '/assets/img/obra/scania-rojo-planta.webp', alt: 'Camión Scania rojo frente a la planta de áridos', cap: 'Planta de áridos', href: '/servicios/venta-de-aridos/' },
    { src: '/assets/img/obra/scania-rojo-cargador.webp', alt: 'Camión tolva Scania y cargador frontal en la planta', cap: 'Carga y despacho', href: '/servicios/venta-de-aridos/' },
  ],
};

// Galería
export const galeria = [
  { src: '/assets/img/obra/scania-azul-cargador.webp', alt: 'Cargador frontal Komatsu WA250 cargando un camión Scania azul' },
  { src: '/assets/img/obra/scania-540-komatsu-tajo.webp', alt: 'Camión Scania G540 y excavadora Komatsu PC210 en faena de excavación' },
  { src: '/assets/img/galeria/g4-flota-scania.webp', alt: 'Flota de camiones Scania de Nelco en ruta' },
  { src: '/assets/img/obra/komatsu-cargando-scania-96.webp', alt: 'Excavadora Komatsu PC210 cargando tierra en el camión tolva Scania 96' },
  { src: '/assets/img/obra/scania-rojo-planta.webp', alt: 'Camión Scania rojo frente a la planta de áridos' },
  { src: '/assets/img/obra/cargador-wa270-scania-rojo.webp', alt: 'Cargador Komatsu WA270 cargando áridos en un camión Scania rojo' },
  { src: '/assets/img/obra/komatsu-cargando-camion.webp', alt: 'Excavadora Komatsu PC210 cargando un camión tolva en faena' },
  { src: '/assets/img/galeria/g3-planta-excavadora.webp', alt: 'Planta clasificadora de áridos en operación' },
  { src: '/assets/img/obra/flota-scania-noche.webp', alt: 'Flota de camiones tolva Scania de Nelco al atardecer' },
  { src: '/assets/img/obra/scania-cama-baja-excavadora.webp', alt: 'Camión Scania con cama baja trasladando una excavadora Komatsu' },
  { src: '/assets/img/galeria/g2-camiones-planta.webp', alt: 'Cargador frontal cargando camiones tolva en la planta' },
  { src: '/assets/img/obra/wa-scania-rojo-planta.webp', alt: 'Camión Scania rojo en la planta de áridos' },
  { src: '/assets/img/obra/scania-rojo-cargador.webp', alt: 'Camión tolva Scania rojo y cargador frontal en la planta de áridos' },
  { src: '/assets/img/obra/patio-aridos-aereo.webp', alt: 'Vista del patio de áridos con excavadora, cargador y camiones' },
  { src: '/assets/img/galeria/g1-cargador-scania.webp', alt: 'Cargador frontal y camión Scania junto a los acopios' },
  { src: '/assets/img/obra/wa-scania-blanco-camino.webp', alt: 'Camión Scania trasladando material en un camino de obra' },
];

// SEO de páginas internas
export const pages = {
  nosotros: { title: 'Nosotros | Nelco SpA, transporte, logística y venta de áridos', description: 'Nelco SpA es una empresa especializada en transporte, logística y comercialización de materiales. Misión, visión y valores. Casa matriz en El Quisco y planta de áridos en Melipilla.' },
  servicios: { title: 'Servicios | Movimiento de tierras, áridos y arriendo de maquinaria | Nelco SpA', description: 'Movimiento de tierras, venta de áridos, arriendo de maquinaria y arriendo de camión aljibe (excavadoras, retroexcavadoras, camiones tolva y aljibe).' },
  galeria: { title: 'Galería | Maquinaria, camiones y planta de áridos | Nelco SpA', description: 'Fotos de la maquinaria, los camiones y la planta de áridos de Nelco SpA.' },
  contacto: { title: 'Contacto y cotizaciones | Nelco SpA', description: 'Cotiza movimiento de tierras, áridos o arriendo de maquinaria con Nelco SpA. Av. Isidoro Dubournais 1140, El Quisco.' },
};
