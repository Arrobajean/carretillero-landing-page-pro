import type { Site } from "@/data/company";

type Mode = "Presencial" | "Presencial y online";

export interface Course {
  slug: string;
  kind: "curso" | "pack" | "equipo";
  title: string;
  summary: string;
  description: string[];
  price: string;
  mode: Mode;
  duration: string;
  sites: Site[];
  /** Un certificado por formación. */
  certificates: string[];
  syllabus: string[];
  alt: string;
  /** Punto de la foto que no se debe cortar (`object-position`). */
  focus?: string;
}

/** Lo que entra en el precio de cualquier curso. */
export const included = [
  "Clase teórica y manual",
  "Prácticas con la máquina",
  "Casco, chaleco y calzado de seguridad",
  "Examen y certificado",
];

const everySite: Site[] = ["Fuenlabrada", "Getafe", "Torrejón", "Toledo"];

export const courses: Course[] = [
  {
    slug: "curso-basico-carretillero",
    kind: "curso",
    title: "Curso básico de carretillero",
    summary: "Para quien nunca ha llevado una carretilla. Entras por la mañana y sales con el certificado.",
    description: [
      "Son 8 horas en un solo día. La mañana empieza con las normas de seguridad y las partes de la máquina, y enseguida pasas a conducir.",
      "Practicas con carretilla frontal: arrancar, girar con carga, dejar el palé en la estantería y aparcar. No hace falta experiencia, solo ser mayor de edad.",
    ],
    price: "50 €",
    mode: "Presencial",
    duration: "1 día (8 horas)",
    sites: everySite,
    certificates: ["Carretillero"],
    syllabus: [
      "Normas de seguridad",
      "Tipos de carretilla",
      "Revisión antes de arrancar",
      "Conducción y giros",
      "Carga, apilado y descarga",
      "Circuito con examen",
    ],
    alt: "Alumna con casco y chaleco amarillo al volante de una carretilla",
    focus: "50% 4%",
  },
  {
    slug: "carretillero-puente-grua",
    kind: "curso",
    title: "Carretillero y puente grúa",
    summary: "Dos cursos en dos días. El primero, carretilla; el segundo, la grúa que corre por el techo de la nave.",
    description: [
      "El primer día es el curso de carretillero completo. El segundo aprendes a manejar un puente grúa: eslingas, señales con la mano y movimientos con la carga colgada.",
      "Cada día tiene su parte de teoría, su práctica y su examen. Te llevas un certificado por cada máquina.",
    ],
    price: "90 €",
    mode: "Presencial",
    duration: "2 días (16 horas)",
    sites: ["Fuenlabrada", "Getafe", "Torrejón"],
    certificates: ["Carretillero", "Puente grúa"],
    syllabus: ["Carretilla: teoría y circuito", "Puente grúa: eslingas y señales", "Prácticas con carga", "Examen de cada máquina"],
    alt: "Operario colocando un palé con una carretilla naranja",
    focus: "50% 45%",
  },
  {
    slug: "carretillero-manipulador-alimentos",
    kind: "curso",
    title: "Carretillero y manipulador de alimentos",
    summary: "Los dos certificados que piden en almacenes de alimentación. La parte de alimentos la haces en casa.",
    description: [
      "Un día en la sede para aprender a llevar la carretilla y 4 horas en casa, a tu ritmo, para el curso de manipulador de alimentos.",
      "La parte online trata la higiene, la conservación en frío y cómo evitar que un alimento contamine a otro. Termina con un test.",
    ],
    price: "70 €",
    mode: "Presencial y online",
    duration: "1 día y 4 horas online",
    sites: everySite,
    certificates: ["Carretillero", "Manipulador de alimentos"],
    syllabus: ["Carretilla: teoría y circuito", "Higiene y conservación (online)", "Contaminación cruzada (online)", "Test y examen práctico"],
    alt: "Trabajadora con guantes y gorro en una fábrica de alimentación",
    focus: "60% 30%",
  },
  {
    slug: "pack-top-formacion",
    kind: "pack",
    title: "Pack Top",
    summary: "Cinco formaciones en una semana para trabajar en cualquier puesto del almacén.",
    description: [
      "De lunes a viernes: carretilla, plataforma elevadora, puente grúa y terminales de radiofrecuencia. El manipulador de alimentos lo haces online.",
      "Por separado serían cinco matrículas. Aquí vas con el mismo grupo toda la semana y cada formación tiene su examen.",
    ],
    price: "160 €",
    mode: "Presencial y online",
    duration: "5 días (40 horas)",
    sites: ["Fuenlabrada", "Getafe"],
    certificates: ["Carretillero", "Plataforma elevadora", "Puente grúa", "Radiofrecuencia", "Manipulador de alimentos"],
    syllabus: ["Carretilla", "Plataforma elevadora y trabajo en altura", "Puente grúa", "Terminales de radiofrecuencia", "Manipulador de alimentos (online)"],
    alt: "Dos compañeros revisando un pedido junto a una transpaleta",
    focus: "50% 24%",
  },
  {
    slug: "pack-mega-formacion",
    kind: "pack",
    title: "Pack Mega",
    summary: "Todo el Pack Top y un día más con fregadoras y barredoras industriales.",
    description: [
      "Son los cinco cursos del Pack Top y un sexto día dedicado a la limpieza industrial: fregadora, barredora y cambio de cepillos.",
      "Está pensado para quien busca su primer trabajo en una nave y quiere poder presentarse a varios puestos.",
    ],
    price: "190 €",
    mode: "Presencial y online",
    duration: "6 días (48 horas)",
    sites: ["Fuenlabrada"],
    certificates: ["Carretillero", "Plataforma elevadora", "Puente grúa", "Radiofrecuencia", "Manipulador de alimentos", "Equipos de limpieza"],
    syllabus: ["Las cinco formaciones del Pack Top", "Fregadora y barredora", "Productos y seguridad", "Examen de cada máquina"],
    alt: "Carretilla parada en el pasillo de un almacén con las estanterías llenas",
    focus: "50% 60%",
  },
  {
    slug: "carretilla-frontal",
    kind: "equipo",
    title: "Carretilla frontal",
    summary: "La más común. Carga y descarga camiones y mueve palés por el almacén y el patio.",
    description: [
      "Es la carretilla con el contrapeso detrás. Vuelca si se carga mal, así que buena parte del día va de leer la placa de carga y colocar bien el palé.",
      "Practicas arranque, giros, rampas y apilado con una carretilla frontal.",
    ],
    price: "50 €",
    mode: "Presencial",
    duration: "1 día (8 horas)",
    sites: everySite,
    certificates: ["Carretilla frontal"],
    syllabus: ["Placa de carga y centro de gravedad", "Conducción en llano y en rampa", "Apilado", "Carga y descarga de camión"],
    alt: "Carretilla frontal naranja parada en una nave",
  },
  {
    slug: "carretilla-retractil",
    kind: "equipo",
    title: "Carretilla retráctil",
    summary: "Trabaja en pasillos estrechos y llega a las baldas más altas.",
    description: [
      "El mástil avanza para coger el palé y vuelve atrás para girar. Por eso cabe donde una frontal no entra.",
      "Vas sentado de lado, y acostumbrarse a esa postura es lo primero que se practica. Después, ubicar y recoger palés en altura.",
    ],
    price: "50 €",
    mode: "Presencial",
    duration: "1 día (8 horas)",
    sites: ["Fuenlabrada", "Getafe"],
    certificates: ["Carretilla retráctil"],
    syllabus: ["Puesto de conducción lateral", "Giro en pasillo estrecho", "Ubicar en altura", "Recoger y bajar la carga"],
    alt: "Carretilla retráctil entre dos estanterías",
  },
  {
    slug: "transpaleta-electrica",
    kind: "equipo",
    title: "Transpaleta eléctrica",
    summary: "Mueve palés a ras de suelo, del muelle a la estantería o al camión.",
    description: [
      "Parece fácil hasta que toca frenar con mil kilos encima. El curso se centra en la frenada, los giros cortos y el paso por el muelle.",
      "También aprendes a repartir el peso y a revisar la batería antes de empezar el turno.",
    ],
    price: "50 €",
    mode: "Presencial",
    duration: "1 día (8 horas)",
    sites: everySite,
    certificates: ["Transpaleta eléctrica"],
    syllabus: ["Mandos y batería", "Reparto de la carga", "Frenada y giros cortos", "Muelle y rampa del camión"],
    alt: "Operario con gorro llevando una transpaleta entre estanterías",
    focus: "70% 40%",
  },
  {
    slug: "recogepedidos",
    kind: "equipo",
    title: "Recogepedidos",
    summary: "Subes con la máquina para coger cada artículo de su balda.",
    description: [
      "La plataforma sube contigo encima, así que el arnés y la estabilidad son la primera lección.",
      "Después preparas pedidos en un pasillo de prácticas: lees la lista, te colocas en la ubicación y bajas con la mercancía.",
    ],
    price: "50 €",
    mode: "Presencial",
    duration: "1 día (8 horas)",
    sites: ["Fuenlabrada", "Getafe"],
    certificates: ["Recogepedidos"],
    syllabus: ["Arnés y trabajo en altura", "Subida y desplazamiento", "Preparar un pedido", "Qué hacer si se para arriba"],
    alt: "Trabajador buscando un artículo en un pasillo del almacén",
    focus: "50% 45%",
  },
  {
    slug: "apilador",
    kind: "equipo",
    title: "Apilador",
    summary: "Para almacenes pequeños: lo llevas a pie y sube el palé hasta la balda.",
    description: [
      "Es el paso intermedio entre la transpaleta y la carretilla. Se conduce caminando y levanta la carga en vertical.",
      "Practicas la distancia de seguridad, la subida con carga y cómo dejar el palé recto en la estantería.",
    ],
    price: "50 €",
    mode: "Presencial",
    duration: "1 día (8 horas)",
    sites: everySite,
    certificates: ["Apilador"],
    syllabus: ["Tipos de apilador y carga máxima", "Conducción a pie", "Subida y bajada con carga", "Dejar el palé en la estantería"],
    alt: "Palés de bebidas apilados en un almacén",
    focus: "35% 60%",
  },
];

export const courseSites = ({ sites }: Course) => (sites.length === everySite.length ? "En todas las sedes" : `En ${sites.join(", ")}`.replace(/, ([^,]+)$/, " y $1"));
