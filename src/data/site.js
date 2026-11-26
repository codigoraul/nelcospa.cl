// Contenido local del sitio. Es el respaldo cuando WordPress aún no está conectado (ver src/lib/wp.js).

export const site = {
  name: 'Nelco SpA',
  url: 'https://www.nelcospa.cl',
  email: 'nicole.contreras@nelcospa.cl',
  // Teléfono / WhatsApp en formato internacional sin "+", ej. '56912345678'. Vacío = no se muestra.
  phone: '56974514718',
  phoneLabel: '+56 9 7451 4718',
  instagram: 'https://www.instagram.com/nelco_spa/',
  facebook: 'https://www.facebook.com/profile.php?id=100091550224403',
  address: {
    street: 'Avenida Isidoro Dubournais Nº 1140',
    commune: 'El Quisco',
  },
  designer: { name: 'DiseñoPaginas.cl', url: 'https://diseñopaginas.cl' },
  title: 'Nelco SpA | Movimiento de tierras, venta de áridos y arriendo de maquinaria',
  description:
    'Nelco SpA: empresa familiar de movimiento de tierras, venta de áridos y arriendo de maquinaria (excavadoras, retroexcavadoras, camiones tolva y aljibe). El Quisco y Melipilla, Región Metropolitana y Región de Valparaíso.',
};

export const hero = {
  eyebrow: 'Empresa familiar · El Quisco y Melipilla',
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
    text: 'Áridos para construcción y obras, con despacho a obra desde nuestra planta en Melipilla. Consulta por tipos, cantidades y disponibilidad.',
  },
  {
    slug: 'arriendo-de-maquinaria',
    icon: 'maquinaria',
    image: '/assets/img/obra/scania-cama-baja-excavadora.webp',
    imageAlt: 'Camión Scania con cama baja trasladando una excavadora Komatsu',
    title: 'Arriendo de maquinaria',
    text: 'Excavadoras, retroexcavadoras, camiones tolva y camiones aljibe para el plazo que tu proyecto necesite. Pide tu cotización.',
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
  title: 'Una empresa familiar, con trato directo',
  paragraphs: [
    'Nelco SpA es una empresa familiar dedicada al transporte, el movimiento de tierras y la venta de áridos, con servicio de arriendo de maquinaria.',
    'Trabajamos con una flota propia de camiones y maquinaria, y atendemos obras en la Región Metropolitana y la Región de Valparaíso. Hablas directamente con quienes coordinan tu servicio.',
  ],
  ticks: ['Flota propia de camiones y maquinaria', 'Planta de áridos en Melipilla', 'Cobertura en dos regiones'],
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
      { src: '/assets/img/obra/wa-komatsu-camion-rojo.webp', alt: 'Excavadora Komatsu cargando tierra en un camión tolva Scania' },
      { src: '/assets/img/obra/wa-komatsu-excavando.webp', alt: 'Excavadora Komatsu y camión Scania en faena de excavación' },
      { src: '/assets/img/obra/komatsu-cargando-camion.webp', alt: 'Excavadora Komatsu PC210 cargando un camión tolva en faena' },
      { src: '/assets/img/obra/wa-faena-planta.webp', alt: 'Excavadora, cargador y camiones en faena' },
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
    seoTitle: 'Venta de áridos en El Quisco y Melipilla | Nelco SpA',
    seoDescription: 'Venta de áridos para construcción y obras. Planta de áridos en Melipilla y casa matriz en El Quisco. Cotiza con Nelco SpA.',
    lead: 'Áridos para construcción y obras, con planta en Melipilla y casa matriz en El Quisco.',
    image: '/assets/img/hero-camiones-planta.webp',
    imageAlt: 'Camiones tolva cargando áridos en la planta de Nelco',
    body: [
      'Vendemos áridos para construcción y obras desde nuestra planta en la comuna de Melipilla. Como también somos una empresa de transporte, coordinamos el despacho del material.',
      'Para cotizar, cuéntanos qué material necesitas, la cantidad aproximada y la ubicación de tu obra. Te confirmamos tipos disponibles, cantidades y plazos.',
    ],
    fotos: [
      { src: '/assets/img/obra/scania-rojo-cargador.webp', alt: 'Camión tolva Scania rojo y cargador frontal en la planta de áridos' },
      { src: '/assets/img/obra/wa-scania-rojo-planta.webp', alt: 'Camión Scania rojo en la planta de áridos' },
      { src: '/assets/img/galeria/g3-planta-excavadora.webp', alt: 'Planta clasificadora de áridos en operación' },
      { src: '/assets/img/obra/scania-azul-cargador.webp', alt: 'Cargador frontal Komatsu WA250 cargando un camión Scania azul' },
      { src: '/assets/img/obra/wa-scania-rojo-cargador.webp', alt: 'Cargador frontal cargando áridos en un camión Scania' },
      { src: '/assets/img/galeria/g2-camiones-planta.webp', alt: 'Cargador frontal cargando camiones tolva en la planta' },
      { src: '/assets/img/obra/scania-rojo-planta.webp', alt: 'Camión Scania rojo frente a la planta de áridos' },
      { src: '/assets/img/galeria/g1-cargador-scania.webp', alt: 'Cargador frontal y camión Scania junto a los acopios' },
    ],
    bullets: [
      'Áridos para construcción y obras',
      'Planta de áridos en Melipilla',
      'Transporte en camiones tolva',
      'Consulta por tipos, cantidades y disponibilidad',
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
      { src: '/assets/img/obra/wa-flota-scania.webp', alt: 'Camiones tolva Scania de la flota de Nelco' },
      { src: '/assets/img/galeria/g4-flota-scania.webp', alt: 'Flota de camiones Scania de Nelco en ruta' },
      { src: '/assets/img/obra/komatsu-cargando-camion.webp', alt: 'Excavadora Komatsu PC210 cargando un camión tolva en faena' },
      { src: '/assets/img/obra/wa-komatsu-excavando.webp', alt: 'Excavadora Komatsu y camión Scania en faena de excavación' },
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
  { src: '/assets/img/obra/wa-komatsu-excavando.webp', alt: 'Excavadora Komatsu y camión Scania en faena de excavación' },
  { src: '/assets/img/galeria/g4-flota-scania.webp', alt: 'Flota de camiones Scania de Nelco en ruta' },
  { src: '/assets/img/obra/wa-komatsu-camion-rojo.webp', alt: 'Excavadora Komatsu cargando tierra en un camión tolva Scania' },
  { src: '/assets/img/obra/scania-rojo-planta.webp', alt: 'Camión Scania rojo frente a la planta de áridos' },
  { src: '/assets/img/obra/wa-scania-rojo-cargador.webp', alt: 'Cargador frontal cargando áridos en un camión Scania' },
  { src: '/assets/img/obra/komatsu-cargando-camion.webp', alt: 'Excavadora Komatsu PC210 cargando un camión tolva en faena' },
  { src: '/assets/img/galeria/g3-planta-excavadora.webp', alt: 'Planta clasificadora de áridos en operación' },
  { src: '/assets/img/obra/wa-flota-scania.webp', alt: 'Camiones tolva Scania de la flota de Nelco' },
  { src: '/assets/img/obra/scania-cama-baja-excavadora.webp', alt: 'Camión Scania con cama baja trasladando una excavadora Komatsu' },
  { src: '/assets/img/galeria/g2-camiones-planta.webp', alt: 'Cargador frontal cargando camiones tolva en la planta' },
  { src: '/assets/img/obra/wa-scania-rojo-planta.webp', alt: 'Camión Scania rojo en la planta de áridos' },
  { src: '/assets/img/obra/scania-rojo-cargador.webp', alt: 'Camión tolva Scania rojo y cargador frontal en la planta de áridos' },
  { src: '/assets/img/obra/wa-faena-planta.webp', alt: 'Excavadora, cargador y camiones en faena' },
  { src: '/assets/img/galeria/g1-cargador-scania.webp', alt: 'Cargador frontal y camión Scania junto a los acopios' },
  { src: '/assets/img/obra/wa-scania-blanco-camino.webp', alt: 'Camión Scania trasladando material en un camino de obra' },
];

// SEO de páginas internas
export const pages = {
  nosotros: { title: 'Nosotros | Nelco SpA, empresa familiar de movimiento de tierras', description: 'Nelco SpA es una empresa familiar de transporte, movimiento de tierras y venta de áridos. Casa matriz en El Quisco y planta de áridos en Melipilla.' },
  servicios: { title: 'Servicios | Movimiento de tierras, áridos y arriendo de maquinaria | Nelco SpA', description: 'Movimiento de tierras, venta de áridos y arriendo de maquinaria (excavadoras, retroexcavadoras, camiones tolva y aljibe).' },
  galeria: { title: 'Galería | Maquinaria, camiones y planta de áridos | Nelco SpA', description: 'Fotos de la maquinaria, los camiones y la planta de áridos de Nelco SpA.' },
  contacto: { title: 'Contacto y cotizaciones | Nelco SpA', description: 'Cotiza movimiento de tierras, áridos o arriendo de maquinaria con Nelco SpA. Av. Isidoro Dubournais 1140, El Quisco.' },
};
