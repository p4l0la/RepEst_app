// Datos iniciales institucionales de IREMUJER (Estado Bolivariano de Lara)

export const EVENTO_CONTEO_CODIGOS = new Set([
  '03-ENCUENTROS',
  '02-JORNADAS ATENCIÓN INTEGRAL',
  '07-PREVENCIÓN EMBARAZO TEMPRANO',
  '03-FORMACIÓN Y ACOMPAÑAMIENTO'
]);

export const PROGRAMAS_SEED = [
  {
    id: 'prog-01',
    codigo: 'PROGRAMA 01',
    nombre: 'Atención al Ciudadano',
    descripcion: 'Recepción, canalización y registro de atención directa a la ciudadanía larense',
    icono: 'bi-person-lines-fill',
    color: '#3B82F6',
    orden: 1,
    actividades: [
      {
        id: 'p01-act01',
        codigo: '01-ATENCIÓN AL CIUDADANO',
        tituloSidebar: '01-Atención Ciudadano',
        nombre: '01 - Atención Integral al Ciudadano',
        descripcionResumida: 'Recepción de solicitudes, orientación comunal y canalización de trámites.',
        descripcionCompleta: 'Recepción directa de solicitudes, orientación comunal y canalización institucional en taquilla y despacho.',
        metaAnual: 1500,
        requiereSoporteFisico: false,
        orden: 1
      }
    ]
  },
  {
    id: 'prog-02',
    codigo: 'PROGRAMA 02',
    nombre: 'Mamá Rosa',
    descripcion: 'Atención integral, acompañamiento legal, psicológico y protección social a la mujer',
    icono: 'bi-heart-pulse-fill',
    color: '#EC4899',
    orden: 2,
    actividades: [
      {
        id: 'p02-act02',
        codigo: '02-CASO SOCIAL',
        tituloSidebar: '02-Casos Sociales',
        nombre: '02 - Ayudas y Casos Sociales',
        descripcionResumida: 'Atención y ayuda social prioritaria a mujeres en situación de vulnerabilidad.',
        metaAnual: 850,
        requiereSoporteFisico: true,
        orden: 1
      },
      {
        id: 'p02-act03',
        codigo: '03-COMITÉ MUJERES',
        tituloSidebar: '03-Comités de Mujeres',
        nombre: '03 - Comités de Mujeres',
        descripcionResumida: 'Conformación y juramentación de comités de mujeres en asambleas populares.',
        metaAnual: 400,
        requiereSoporteFisico: true,
        orden: 2
      },
      {
        id: 'p02-act04',
        codigo: '04-ORIEN. PSICO Y LEGAL',
        tituloSidebar: '04-Orientación Legal/Psico',
        nombre: '04 - Orientación Psicológica y Legal',
        descripcionResumida: 'Asesoría jurídica gratuita y acompañamiento psicológico confidencial.',
        metaAnual: 1200,
        requiereSoporteFisico: true,
        orden: 3
      },
      {
        id: 'p02-act05',
        codigo: '05-TALLER LEGAL/PSICO',
        tituloSidebar: '05-Talleres Preventivos',
        nombre: '05 - Talleres de Prevención y Salud Mental',
        descripcionResumida: 'Formación comunal sobre leyes de género y fortalecimiento de la salud mental.',
        metaAnual: 300,
        requiereSoporteFisico: true,
        orden: 4
      },
      {
        id: 'p02-act07',
        codigo: '07-ESPECIALIZADA',
        tituloSidebar: '07-Casos Especiales',
        nombre: '07 - Atención Especializada de Casos',
        descripcionResumida: 'Intervención y acompañamiento judicial en situaciones de violencia extrema.',
        metaAnual: 180,
        requiereSoporteFisico: true,
        orden: 5
      }
    ]
  },
  {
    id: 'prog-03',
    codigo: 'PROGRAMA 03',
    nombre: 'Mujer Productora',
    descripcion: 'Impulso al emprendimiento socioproductivo, financiamiento y empoderamiento económico',
    icono: 'bi-piggy-bank-fill',
    color: '#10B981',
    orden: 3,
    actividades: [
      {
        id: 'p03-act01',
        codigo: '01-MUJER CAPTADA',
        tituloSidebar: '01-Mujer Captada',
        nombre: '01 - Captación de Emprendedoras',
        descripcionResumida: 'Registro, censo y diagnóstico de mujeres con iniciativas socioproductivas.',
        metaAnual: 600,
        requiereSoporteFisico: true,
        orden: 1
      },
      {
        id: 'p03-act02',
        codigo: '02-DONACIONES ECONÓMICAS',
        tituloSidebar: '02-Donaciones Insumos',
        nombre: '02 - Donaciones e Insumos Productivos',
        descripcionResumida: 'Asignación de kits textiles, maquinaria y herramientas para emprender.',
        metaAnual: 250,
        requiereSoporteFisico: true,
        orden: 2
      },
      {
        id: 'p03-act03',
        codigo: '03-ENCUENTROS',
        tituloSidebar: '03-Encuentros y Ferias',
        nombre: '03 - Ferias y Vitrinas Productivas',
        descripcionResumida: 'Organización de ferias comerciales para comercializar la producción femenina.',
        metaAnual: 90,
        requiereSoporteFisico: true,
        orden: 3
      },
      {
        id: 'p03-act04',
        codigo: '04-ACTIVIDADES',
        tituloSidebar: '04-Capacitación Oficios',
        nombre: '04 - Talleres de Oficios y Finanzas',
        descripcionResumida: 'Capacitación en artes, oficios y gestión administrativa comunal.',
        metaAnual: 350,
        requiereSoporteFisico: true,
        orden: 4
      }
    ]
  },
  {
    id: 'prog-04',
    codigo: 'PROGRAMA 04',
    nombre: 'Salud Integral y Desarrollo de la Mujer',
    descripcion: 'Atención oncológica, ginecológica, prevención y fomento de redes de sororidad comunal',
    icono: 'bi-hospital-fill',
    color: '#8B5CF6',
    orden: 4,
    actividades: [
      {
        id: 'p04-act01',
        codigo: '01-ATENCIÓN PSICOLÓGICA CÁNCER',
        tituloSidebar: '01-Psico Oncología',
        nombre: '01 - Atención Psicológica en Cáncer',
        descripcionResumida: 'Acompañamiento psicológico a pacientes oncológicas y sobrevivientes de cáncer.',
        descripcionCompleta: 'Brindar atención psicológica a las pacientes en diagnósticos de cáncer u otras enfermedades sobrevivientes, para la superación de dicha etapa.',
        metaAnual: 300,
        requiereSoporteFisico: true,
        orden: 1
      },
      {
        id: 'p04-act02',
        codigo: '02-JORNADAS ATENCIÓN INTEGRAL',
        tituloSidebar: '02-Jornadas de Salud',
        nombre: '02 - Jornadas de Atención Social Integral',
        descripcionResumida: 'Jornadas comunitarias de salud integral para mujeres en todas las etapas de la vida.',
        descripcionCompleta: 'Realizar jornadas de atención social integral a la mujer en todas las etapas de su vida, con perspectiva de genero, clase, etnia y patria, en articulación con la secretaria del poder popular para la salud.',
        metaAnual: 500,
        requiereSoporteFisico: true,
        orden: 2
      },
      {
        id: 'p04-act03',
        codigo: '03-SERVICIO MÉDICO GINECOLÓGICO',
        tituloSidebar: '03-Ginecología y Ecos',
        nombre: '03 - Servicio Ginecológico y Citologías',
        descripcionResumida: 'Consultas ginecológicas, ecografías, citologías y prevención de cáncer de cuello y mama.',
        descripcionCompleta: 'Prestar servicio médico de ginecología, obstetricia y medicina general, enfocando en la detección temprana y prevención del cancer de mama, cuello uterino y ovarios.',
        metaAnual: 800,
        requiereSoporteFisico: true,
        orden: 3
      },
      {
        id: 'p04-act04',
        codigo: '04-EXÁMENES Y MEDICAMENTOS',
        tituloSidebar: '04-Exámenes y Fármacos',
        nombre: '04 - Apoyo en Exámenes y Medicamentos',
        descripcionResumida: 'Suministro de fármacos, insumos médicos y exámenes de laboratorio a bajo costo.',
        descripcionCompleta: 'Apoyar con exámenes, medicamentos e insumos farmacéuticos de bajo y mediano costo para garantizar la salud integral de las mujeres.',
        metaAnual: 650,
        requiereSoporteFisico: true,
        orden: 4
      },
      {
        id: 'p04-act05',
        codigo: '05-CAPTACIÓN GESTANTES Y LACTANTES',
        tituloSidebar: '05-Gestantes y Lactantes',
        nombre: '05 - Captación de Gestantes y Lactantes',
        descripcionResumida: 'Captación y formación preventiva comunitaria para futuras madres y período de lactancia.',
        descripcionCompleta: 'Captar y formar a las mujeres gestantes y lactantes del estado Lara en articulación con el poder popular organizado y equipo de salud.',
        metaAnual: 450,
        requiereSoporteFisico: true,
        orden: 5
      },
      {
        id: 'p04-act06',
        codigo: '06-DONACIONES KITS MATERNOS',
        tituloSidebar: '06-Kits y Canastillas',
        nombre: '06 - Donaciones de Canastillas Maternas',
        descripcionResumida: 'Dotación gratuita de kits materno-infantiles, canastillas y pañales para recién nacidos.',
        descripcionCompleta: 'Realizar donaciones de kit maternos infantil, canastillas, entre otros a mujeres gestantes y lactantes del Estado Lara.',
        metaAnual: 350,
        requiereSoporteFisico: true,
        orden: 6
      },
      {
        id: 'p04-act07',
        codigo: '07-PREVENCIÓN EMBARAZO TEMPRANO',
        tituloSidebar: '07-Prevención Embarazo',
        nombre: '07 - Prevención de Embarazo Precoz',
        descripcionResumida: 'Talleres formativos en liceos y comunidades para reducir el embarazo adolescente.',
        descripcionCompleta: 'Efectuar talleres y jornadas para la prevención y reducción del embarazo a temprana edad y en la adolescencia de la mano con los Centros Educativos.',
        metaAnual: 400,
        requiereSoporteFisico: true,
        orden: 7
      },
      {
        id: 'p04-act08',
        codigo: '08-AMOR PROPIO Y AUTOCUIDADO',
        tituloSidebar: '08-Amor Propio y Deporte',
        nombre: '08 - Amor Propio, Recreación y Paz',
        descripcionResumida: 'Actividades recreativas, autocuidado y salud mental para redes de apoyo comunitario.',
        descripcionCompleta: 'Atender a las mujeres con actividades para incentivar el amor propio, autocuidado, atención social recreativa y deportiva.',
        metaAnual: 500,
        requiereSoporteFisico: true,
        orden: 8
      },
      {
        id: 'p04-act09',
        codigo: '09-FECHAS EMBLEMÁTICAS',
        tituloSidebar: '09-Efemérides y Sororidad',
        nombre: '09 - Fechas Emblemáticas y Sororidad',
        descripcionResumida: 'Conmemoración institucional de fechas emblemáticas de la mujer y red de sororidad.',
        descripcionCompleta: 'Festejar la conmemoracion de las fechas emblematicas en el marco de la mujer, reconociendo su papel fundamental en la sociedad.',
        metaAnual: 250,
        requiereSoporteFisico: true,
        orden: 9
      }
    ]
  },
  {
    id: 'prog-05',
    codigo: 'PROGRAMA 05',
    nombre: 'Casa de Paso Maternal',
    descripcion: 'Atención integral, alojamiento, nutrición y acompañamiento integral a madres y gestantes',
    icono: 'bi-house-heart-fill',
    color: '#06B6D4',
    orden: 5,
    actividades: [
      {
        id: 'p05-act02',
        codigo: '02-CAPTACIÓN FICHA TÉCNICA',
        tituloSidebar: '02-Ficha Técnica Gestantes',
        nombre: '02 - Captación y Ficha Técnica Maternal',
        descripcionResumida: 'Captación y levantamiento de ficha técnica para futuras madres en la casa de paso.',
        descripcionCompleta: 'Realizar la captación, levantamiento de ficha técnica a las futuras madres para la atención personalizada y eficiente dentro de la casa de paso.',
        metaAnual: 200,
        requiereSoporteFisico: true,
        orden: 1
      },
      {
        id: 'p05-act03',
        codigo: '03-FORMACIÓN Y ACOMPAÑAMIENTO',
        tituloSidebar: '03-Círculos Gestacionales',
        nombre: '03 - Formación y Círculos Gestacionales',
        descripcionResumida: 'Acompañamiento psicológico, legal y capacitación productiva pre y postnatal.',
        descripcionCompleta: 'Impartir formación, acompañamiento psicologico, legal, asi como la capacitación productiva en los circulos de apoyos gestacional.',
        metaAnual: 300,
        requiereSoporteFisico: true,
        orden: 2
      },
      {
        id: 'p05-act04',
        codigo: '04-PUBLICIDAD COMUNICACIONAL',
        tituloSidebar: '04-Difusión Municipios Foráneos',
        nombre: '04 - Difusión y Pernocta Foránea',
        descripcionResumida: 'Difusión de servicios para pernocta de embarazadas de municipios foráneos.',
        descripcionCompleta: 'Promover la publicidad comunicacional de la casa de paso para mujeres de Municipios Foráneos.',
        metaAnual: 150,
        requiereSoporteFisico: true,
        orden: 3
      },
      {
        id: 'p05-act05',
        codigo: '05-NUTRICIÓN GESTANTES RESIDENTES',
        tituloSidebar: '05-Nutrición y Dietas Balanceadas',
        nombre: '05 - Nutrición Balanceada y Salud Fetal',
        descripcionResumida: 'Alimentación calórica y educación nutricional para gestantes residentes.',
        descripcionCompleta: 'Garantizar una nutrición adecuada y variada a las mujeres gestantes residentes en la Casa de Paso Maternal.',
        metaAnual: 450,
        requiereSoporteFisico: true,
        orden: 4
      }
    ]
  }
];

export const MUNICIPIOS_LARA_SEED = [
  {
    id: 'mun-iribarren',
    nombre: 'Iribarren (Barquisimeto)',
    capital: 'Barquisimeto',
    parroquias: [
      { id: 'parr-buena-vista', nombre: 'Buena Vista', comunas: [] },
      { id: 'parr-catedral', nombre: 'Catedral', comunas: ['Comuna Trinitarias', 'Comuna Libertador'] },
      { id: 'parr-concepcion', nombre: 'Concepción', comunas: ['Comuna Centro Histórico', 'Comuna Obelisco Heroico', 'Comuna Bolívar Viva'] },
      { id: 'parr-aguedo-felipe-alvarado', nombre: 'Aguedo Felipe Alvarado', comunas: [] },
      { id: 'parr-juan-de-villegas', nombre: 'Juan de Villegas', comunas: [] },
      { id: 'parr-juarez', nombre: 'Juárez', comunas: [] },
      { id: 'parr-el-cuji', nombre: 'El Cují', comunas: [] },
      { id: 'parr-santa-rosa', nombre: 'Santa Rosa', comunas: ['Comuna Río Turbio', 'Comuna El Cercado Esperanza', 'Comuna Santa Rosa Vence'] },
      { id: 'parr-tamaca', nombre: 'Tamaca', comunas: [] },
      { id: 'parr-union', nombre: 'Unión', comunas: ['Comuna Unión Fuerte', 'Comuna Tamaca Norte', 'Comuna La Ruezga Combativa', 'Comuna Unión Patriótica'] },
      { id: 'parr-ana-soto', nombre: 'Guerrera Ana Soto', comunas: ['Comuna Guerrera del Oeste', 'Comuna Batalla de los Horcones', 'Comuna Florecer Socialista'] }
    ]
  },
  {
    id: 'mun-andres-eloy',
    nombre: 'Andrés Eloy Blanco (Sanare)',
    capital: 'Sanare',
    parroquias: [
      { id: 'parr-quebrada-honda-guache', nombre: 'Quebrada Honda de Guache', comunas: [] },
      { id: 'parr-pio-tamayo', nombre: 'Pío Tamayo', comunas: ['Comuna Cafetalera de Sanare'] },
      { id: 'parr-yacambu', nombre: 'Yacambú', comunas: [] }
    ]
  },
  {
    id: 'mun-crespo',
    nombre: 'Crespo (Duaca)',
    capital: 'Duaca',
    parroquias: [
      { id: 'parr-freitez', nombre: 'Freitez', comunas: ['Comuna Duaca Revolucionaria', 'Comuna Valle de Duaca'] },
      { id: 'parr-jose-maria-blanco', nombre: 'José María Blanco', comunas: [] }
    ]
  },
  {
    id: 'mun-jimenez',
    nombre: 'Jiménez (Quíbor)',
    capital: 'Quíbor',
    parroquias: [
      { id: 'parr-juan-b-rodriguez', nombre: 'Juan Bautista Rodríguez', comunas: ['Comuna Tierra Viva Quíbor', 'Comuna Artesanal Tintorero', 'Comuna Tintorero Florece'] },
      { id: 'parr-san-miguel-jimenez', nombre: 'San Miguel', comunas: [] },
      { id: 'parr-jose-bernardo-durante', nombre: 'José Bernardo Durante', comunas: [] },
      { id: 'parr-coronel-mariano-peraza', nombre: 'Coronel Mariano Peraza', comunas: [] },
      { id: 'parr-diego-de-lozada', nombre: 'Diego de Lozada', comunas: [] },
      { id: 'parr-paraiso-san-jose', nombre: 'Paraíso de San José', comunas: [] },
      { id: 'parr-tintorero', nombre: 'Tintorero', comunas: [] },
      { id: 'parr-cuara', nombre: 'Cuara', comunas: [] }
    ]
  },
  {
    id: 'mun-moran',
    nombre: 'Morán (El Tocuyo)',
    capital: 'El Tocuyo',
    parroquias: [
      { id: 'parr-guarico', nombre: 'Guárico', comunas: [] },
      { id: 'parr-bolivar-moran', nombre: 'Bolívar (El Tocuyo)', comunas: ['Comuna Ciudad Madre', 'Comuna Los Humocaros'] },
      { id: 'parr-humocaro-alto', nombre: 'Humocaro Alto', comunas: [] },
      { id: 'parr-humocaro-bajo', nombre: 'Humocaro Bajo', comunas: [] },
      { id: 'parr-moran-hilario-luna', nombre: 'Morán Hilario Luna y Luna', comunas: [] },
      { id: 'parr-la-candelaria', nombre: 'La Candelaria', comunas: [] },
      { id: 'parr-anzoategui', nombre: 'Anzoátegui', comunas: [] }
    ]
  },
  {
    id: 'mun-palavecino',
    nombre: 'Palavecino (Cabudare)',
    capital: 'Cabudare',
    parroquias: [
      { id: 'parr-agua-viva', nombre: 'Agua Viva', comunas: ['Comuna Tarabana', 'Comuna Manzano Verde'] },
      { id: 'parr-cabudare', nombre: 'Cabudare', comunas: ['Comuna Río Cenizo', 'Comuna Cabudare Centro'] },
      { id: 'parr-jose-g-bastidas', nombre: 'José Gregorio Bastidas', comunas: ['Comuna El Recreo', 'Comuna La Piedad Fértil'] }
    ]
  },
  {
    id: 'mun-simon-planas',
    nombre: 'Simón Planas (Sarare)',
    capital: 'Sarare',
    parroquias: [
      { id: 'parr-gustavo-vegas-leon', nombre: 'Gustavo Vegas León', comunas: [] },
      { id: 'parr-sarare', nombre: 'Sarare', comunas: ['Comuna El Maizal'] },
      { id: 'parr-buria', nombre: 'Buría', comunas: [] }
    ]
  },
  {
    id: 'mun-torres',
    nombre: 'Torres (Carora)',
    capital: 'Carora',
    parroquias: [
      { id: 'parr-trinidad-samuel', nombre: 'Trinidad Samuel', comunas: ['Comuna Carora Heroica', 'Comuna Pedro León Torres', 'Comuna Carora Libre'] },
      { id: 'parr-cecilio-zubillaga', nombre: 'Cecilio Zubillaga', comunas: [] },
      { id: 'parr-chiquinquira', nombre: 'Chiquinquirá', comunas: [] },
      { id: 'parr-espinoza-monteros', nombre: 'Espinoza de los Monteros', comunas: [] },
      { id: 'parr-las-mercedes', nombre: 'Las Mercedes', comunas: [] },
      { id: 'parr-manuel-morillo', nombre: 'Manuel Morillo', comunas: [] },
      { id: 'parr-montana-verde', nombre: 'Montaña Verde', comunas: [] },
      { id: 'parr-montes-de-oca', nombre: 'Montes de Oca', comunas: [] },
      { id: 'parr-torres', nombre: 'Torres', comunas: [] },
      { id: 'parr-reyes-vargas', nombre: 'Reyes Vargas', comunas: ['Comuna Atarigua Productiva'] },
      { id: 'parr-altagracia', nombre: 'Altagracia', comunas: [] },
      { id: 'parr-camacaro', nombre: 'Camacaro', comunas: [] },
      { id: 'parr-castaneda', nombre: 'Castañeda', comunas: [] },
      { id: 'parr-heriberto-arroyo', nombre: 'Heriberto Arroyo', comunas: [] },
      { id: 'parr-el-blanco', nombre: 'El Blanco', comunas: [] },
      { id: 'parr-lara', nombre: 'Lara', comunas: [] },
      { id: 'parr-antonio-diaz', nombre: 'Antonio Díaz', comunas: [] }
    ]
  },
  {
    id: 'mun-urdaneta',
    nombre: 'Urdaneta (Siquisique)',
    capital: 'Siquisique',
    parroquias: [
      { id: 'parr-xaguas', nombre: 'Xaguas (Baragua)', comunas: [] },
      { id: 'parr-siquisique', nombre: 'Siquisique (Siquisique)', comunas: ['Comuna Siquisique Productiva'] },
      { id: 'parr-san-miguel-urdaneta', nombre: 'San Miguel (Aguada Grande)', comunas: [] },
      { id: 'parr-moroturo', nombre: 'Moroturo (Santa Inés)', comunas: [] }
    ]
  }
];

export const USUARIOS_SEED = [
  {
    cedula: 'V-12345678',
    email: 'admin@iremujer.gob.ve',
    nombre: 'Dra. Carmen Alvarado',
    rol: 'Admin',
    cargo: 'Directora General de Planificación y Estadísticas',
    departamento: 'Despacho Institucional',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    cedula: 'V-24567890',
    email: 'trabajador@iremujer.gob.ve',
    nombre: 'Lcda. María Mendoza',
    rol: 'Trabajador',
    cargo: 'Promotora Social - Atención Mamá Rosa',
    departamento: 'Coordinación Mamá Rosa',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
  },
  {
    cedula: 'V-20112233',
    email: 'yulisbeth.perez@iremujer.gob.ve',
    nombre: 'Abg. Yulisbeth Pérez',
    rol: 'Trabajador',
    cargo: 'Asesora Jurídica - Defensa de la Mujer',
    departamento: 'Consultoría Jurídica Mamá Rosa',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    cedula: 'V-18445566',
    email: 'ana.torrealba@iremujer.gob.ve',
    nombre: 'Psic. Ana Gabriela Torrealba',
    rol: 'Trabajador',
    cargo: 'Psicóloga Clínica',
    departamento: 'Atención Psicosocial',
    avatarUrl: null
  },
  {
    cedula: 'V-19334455',
    email: 'elena.colmenarez@iremujer.gob.ve',
    nombre: 'Lcda. Elena Colmenárez',
    rol: 'Trabajador',
    cargo: 'Coordinadora de Emprendimiento',
    departamento: 'Mujer Productora',
    avatarUrl: null
  },
  {
    cedula: 'V-21778899',
    email: 'rosaura.vargas@iremujer.gob.ve',
    nombre: 'T.S. Rosaura Vargas',
    rol: 'Trabajador',
    cargo: 'Trabajadora Social',
    departamento: 'Casa de Paso Maternal',
    avatarUrl: null
  }
];

export const REPORTES_SEED = [
  {
    codigoReporte: 'REP-2026-001',
    actividadId: 'p01-act01',
    fecha: '2026-11-23',
    municipioId: 'mun-iribarren',
    parroquiaId: 'parr-catedral',
    comunaNombre: 'Comuna Trinitarias',
    direccionLugar: 'Sede Central Iremujer, Taquilla de Atención, Carrera 19 con Calle 25',
    responsables: ['Dra. Carmen Alvarado'],
    descripcion: 'Atención presencial en taquilla institucional de Iremujer.',
    detalles: { tipoCaso: 'Recepción de solicitudes ciudadanas y canalizaciones', observacion: 'Atención presencial en taquilla institucional de Iremujer.' },
    totalBeneficiarios: 48,
    estado: 'ENTREGADO',
    creadoPorEmail: 'admin@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-002',
    actividadId: 'p02-act03',
    fecha: '2026-11-20',
    municipioId: 'mun-iribarren',
    parroquiaId: 'parr-ana-soto',
    comunaNombre: 'Comuna Batalla de los Horcones',
    direccionLugar: 'Casa Comunal del Oeste, Sector El Garabatal',
    responsables: ['Lcda. María Mendoza'],
    descripcion: 'Conformación de 3 comités de mujeres en asamblea popular.',
    detalles: { observacion: 'Conformación de 3 comités de mujeres en asamblea popular.' },
    totalBeneficiarios: 65,
    estado: 'ENTREGADO',
    soporteFisicoFecha: '2026-11-21',
    recibidoPorEmail: 'admin@iremujer.gob.ve',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-003',
    actividadId: 'p02-act04',
    fecha: '2026-11-21',
    municipioId: 'mun-iribarren',
    parroquiaId: 'parr-concepcion',
    comunaNombre: 'Comuna Obelisco Heroico',
    direccionLugar: 'Base de Misiones El Obelisco, Salón de Usos Múltiples',
    responsables: ['Lcda. María Mendoza', 'Abg. Yulisbeth Pérez'],
    descripcion: 'Atención individualizada y seguimiento psicosocial.',
    detalles: { area: 'Orientación Legal y Psicológica Combinada', tipoCaso: 'Violencia psicológica y asesoría de manutención', observacion: 'Atención individualizada y seguimiento psicosocial.' },
    totalBeneficiarios: 28,
    estado: 'PENDIENTE',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-004',
    actividadId: 'p03-act02',
    fecha: '2026-11-19',
    municipioId: 'mun-torres',
    parroquiaId: 'parr-trinidad-samuel',
    comunaNombre: 'Comuna Carora Heroica',
    direccionLugar: 'Casa de la Mujer Caroreña, Calle Bolívar con Comercio',
    responsables: ['Abg. Yulisbeth Pérez'],
    descripcion: 'Entrega de kit textil de costura para Confecciones Renacer Femenino.',
    detalles: { tipoInsumo: 'Kit textil de costura y telas para confección', cedulaResponsable: 'V-15.654.890', emprendimiento: 'Confecciones Renacer Femenino' },
    totalBeneficiarios: 15,
    estado: 'PENDIENTE',
    creadoPorEmail: 'yulisbeth.perez@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-005',
    actividadId: 'p04-act03',
    fecha: '2026-11-22',
    municipioId: 'mun-jimenez',
    parroquiaId: 'parr-juan-b-rodriguez',
    comunaNombre: 'Comuna Tierra Viva Quíbor',
    direccionLugar: 'Hospital Dr. Baudilio Lara, Área de Consulta Ginecológica',
    responsables: ['Dra. Carmen Alvarado', 'Lcda. María Mendoza'],
    descripcion: 'Jornada médica en conjunto con el Hospital Dr. Baudilio Lara.',
    detalles: { tipoCaso: 'Pesquisa citológica, ecografías y consulta médica ginecológica', observacion: 'Jornada médica en conjunto con el Hospital Dr. Baudilio Lara.' },
    totalBeneficiarios: 74,
    estado: 'ENTREGADO',
    soporteFisicoFecha: '2026-11-23',
    recibidoPorEmail: 'admin@iremujer.gob.ve',
    creadoPorEmail: 'admin@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-006',
    actividadId: 'p04-act01',
    fecha: '2026-11-18',
    municipioId: 'mun-palavecino',
    parroquiaId: 'parr-jose-g-bastidas',
    comunaNombre: 'Comuna El Recreo',
    direccionLugar: 'Ambulatorio Urbano Don Felipe Ponte, Cabudare Centro',
    responsables: ['Lcda. María Mendoza'],
    descripcion: 'Círculo de apoyo emocional para pacientes en remisión y tratamiento.',
    detalles: { tipoCaso: 'Acompañamiento psicológico y terapia de resiliencia', observacion: 'Círculo de apoyo emocional para pacientes en remisión y tratamiento.' },
    totalBeneficiarios: 19,
    estado: 'PENDIENTE',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-007',
    actividadId: 'p05-act02',
    fecha: '2026-11-21',
    municipioId: 'mun-moran',
    parroquiaId: 'parr-bolivar-moran',
    comunaNombre: 'Comuna Ciudad Madre',
    direccionLugar: 'Casa de Paso Maternal Iremujer, Calle Principal El Tocuyo',
    responsables: ['Lcda. María Mendoza'],
    descripcion: 'Captación de gestante foránea para estadía segura previa al parto.',
    detalles: { tipoCaso: 'Levantamiento de ficha clínica y registro de ingreso', observacion: 'Captación de gestante foránea para estadía segura previa al parto.' },
    totalBeneficiarios: 12,
    estado: 'ENTREGADO',
    soporteFisicoFecha: '2026-11-22',
    recibidoPorEmail: 'admin@iremujer.gob.ve',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-008',
    actividadId: 'p01-act01',
    fecha: '2026-11-22',
    municipioId: 'mun-iribarren',
    parroquiaId: 'parr-concepcion',
    comunaNombre: null,
    direccionLugar: 'Taquilla Central Iremujer, Carrera 19',
    responsables: ['Dra. Carmen Alvarado'],
    descripcion: 'Orientación jurídica inicial a ciudadana sobre manutención familiar',
    detalles: { observacion: 'Orientación jurídica inicial a ciudadana sobre manutención familiar' },
    totalBeneficiarios: 15,
    estado: 'ENTREGADO',
    creadoPorEmail: 'admin@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-009',
    actividadId: 'p01-act01',
    fecha: '2026-11-21',
    municipioId: 'mun-palavecino',
    parroquiaId: 'parr-cabudare',
    comunaNombre: 'Comuna Cabudare Centro',
    direccionLugar: 'Jornada Móvil de Atención en Plaza Bolívar de Cabudare',
    responsables: ['Abg. Sofía Pérez'],
    descripcion: 'Recepción de solicitudes de apoyo de salud y medicamentos',
    detalles: { observacion: 'Recepción de solicitudes de apoyo de salud y medicamentos' },
    totalBeneficiarios: 22,
    estado: 'ENTREGADO',
    creadoPorEmail: 'admin@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-010',
    actividadId: 'p01-act01',
    fecha: '2026-11-19',
    municipioId: 'mun-iribarren',
    parroquiaId: 'parr-santa-rosa',
    comunaNombre: 'Comuna Santa Rosa Vence',
    direccionLugar: 'Ambulatorio Urbano de Santa Rosa',
    responsables: ['Lcda. María Mendoza'],
    descripcion: 'Canalización de casos y orientación preventiva biopsicosocial',
    detalles: { observacion: 'Canalización de casos y orientación preventiva biopsicosocial' },
    totalBeneficiarios: 18,
    estado: 'ENTREGADO',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-011',
    actividadId: 'p01-act01',
    fecha: '2026-11-17',
    municipioId: 'mun-torres',
    parroquiaId: 'parr-trinidad-samuel',
    comunaNombre: 'Comuna Carora Libre',
    direccionLugar: 'Base de Misiones Carora Histórica',
    responsables: ['Abg. Sofía Pérez'],
    descripcion: 'Taquilla comunal itinerante de atención a denuncias y orientación legal',
    detalles: { observacion: 'Taquilla comunal itinerante de atención a denuncias y orientación legal' },
    totalBeneficiarios: 26,
    estado: 'ENTREGADO',
    creadoPorEmail: 'admin@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-012',
    actividadId: 'p01-act01',
    fecha: '2026-11-15',
    municipioId: 'mun-iribarren',
    parroquiaId: 'parr-union',
    comunaNombre: 'Comuna Unión Patriótica',
    direccionLugar: 'Casa Comunal Barrio Unión, Sector 2',
    responsables: ['Dra. Carmen Alvarado'],
    descripcion: 'Recepción de cartas y trámites de ayudas sociales institucionales',
    detalles: { observacion: 'Recepción de cartas y trámites de ayudas sociales institucionales' },
    totalBeneficiarios: 34,
    estado: 'ENTREGADO',
    creadoPorEmail: 'admin@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-013',
    actividadId: 'p01-act01',
    fecha: '2026-11-12',
    municipioId: 'mun-jimenez',
    parroquiaId: 'parr-juan-b-rodriguez',
    comunaNombre: 'Comuna Tintorero Florece',
    direccionLugar: 'Plaza Bolívar de Quíbor, Punto de Atención',
    responsables: ['Lcda. María Mendoza'],
    descripcion: 'Atención a ciudadanas sobre programas socioproductivos',
    detalles: { observacion: 'Atención a ciudadanas sobre programas socioproductivos' },
    totalBeneficiarios: 20,
    estado: 'ENTREGADO',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  }
];
