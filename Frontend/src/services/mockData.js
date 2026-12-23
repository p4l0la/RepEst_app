// Datos institucionales para Iremujer (Lara, Venezuela)

export const PROGRAMAS = [
  {
    id: 'prog-01',
    codigo: 'PROGRAMA 01',
    nombre: 'Atención al Ciudadano',
    descripcion: 'Recepción, canalización y registro de atención directa a la ciudadanía larense',
    icono: 'bi-person-lines-fill',
    color: '#3B82F6',
    actividades: [
      {
        id: 'p01-act01',
        codigo: '01-ATENCIÓN AL CIUDADANO',
        tituloSidebar: '01-Atención Ciudadano',
        nombre: '01 - Atención Integral al Ciudadano',
        descripcionResumida: 'Recepción de solicitudes, orientación comunal y canalización de trámites.',
        descripcionCompleta: 'Recepción directa de solicitudes, orientación comunal y canalización institucional en taquilla y despacho.',
        metaAnual: 1500,
        requiereSoporteFisico: false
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
    actividades: [
      {
        id: 'p02-act02',
        codigo: '02-CASO SOCIAL',
        tituloSidebar: '02-Casos Sociales',
        nombre: '02 - Ayudas y Casos Sociales',
        descripcionResumida: 'Atención y ayuda social prioritaria a mujeres en situación de vulnerabilidad.',
        metaAnual: 850,
        requiereSoporteFisico: true
      },
      {
        id: 'p02-act03',
        codigo: '03-COMITÉ MUJERES',
        tituloSidebar: '03-Comités de Mujeres',
        nombre: '03 - Comités de Mujeres',
        descripcionResumida: 'Conformación y juramentación de comités de mujeres en asambleas populares.',
        metaAnual: 400,
        requiereSoporteFisico: true
      },
      {
        id: 'p02-act04',
        codigo: '04-ORIEN. PSICO Y LEGAL',
        tituloSidebar: '04-Orientación Legal/Psico',
        nombre: '04 - Orientación Psicológica y Legal',
        descripcionResumida: 'Asesoría jurídica gratuita y acompañamiento psicológico confidencial.',
        metaAnual: 1200,
        requiereSoporteFisico: true
      },
      {
        id: 'p02-act05',
        codigo: '05-TALLER LEGAL/PSICO',
        tituloSidebar: '05-Talleres Preventivos',
        nombre: '05 - Talleres de Prevención y Salud Mental',
        descripcionResumida: 'Formación comunal sobre leyes de género y fortalecimiento de la salud mental.',
        metaAnual: 300,
        requiereSoporteFisico: true
      },
      {
        id: 'p02-act07',
        codigo: '07-ESPECIALIZADA',
        tituloSidebar: '07-Casos Especiales',
        nombre: '07 - Atención Especializada de Casos',
        descripcionResumida: 'Intervención y acompañamiento judicial en situaciones de violencia extrema.',
        metaAnual: 180,
        requiereSoporteFisico: true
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
    actividades: [
      {
        id: 'p03-act01',
        codigo: '01-MUJER CAPTADA',
        tituloSidebar: '01-Mujer Captada',
        nombre: '01 - Captación de Emprendedoras',
        descripcionResumida: 'Registro, censo y diagnóstico de mujeres con iniciativas socioproductivas.',
        metaAnual: 600,
        requiereSoporteFisico: true
      },
      {
        id: 'p03-act02',
        codigo: '02-DONACIONES ECONÓMICAS',
        tituloSidebar: '02-Donaciones Insumos',
        nombre: '02 - Donaciones e Insumos Productivos',
        descripcionResumida: 'Asignación de kits textiles, maquinaria y herramientas para emprender.',
        metaAnual: 250,
        requiereSoporteFisico: true
      },
      {
        id: 'p03-act03',
        codigo: '03-ENCUENTROS',
        tituloSidebar: '03-Encuentros y Ferias',
        nombre: '03 - Ferias y Vitrinas Productivas',
        descripcionResumida: 'Organización de ferias comerciales para comercializar la producción femenina.',
        metaAnual: 90,
        requiereSoporteFisico: true
      },
      {
        id: 'p03-act04',
        codigo: '04-ACTIVIDADES',
        tituloSidebar: '04-Capacitación Oficios',
        nombre: '04 - Talleres de Oficios y Finanzas',
        descripcionResumida: 'Capacitación en artes, oficios y gestión administrativa comunal.',
        metaAnual: 350,
        requiereSoporteFisico: true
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
    actividades: [
      {
        id: 'p04-act01',
        codigo: '01-ATENCIÓN PSICOLÓGICA CÁNCER',
        tituloSidebar: '01-Psico Oncología',
        nombre: '01 - Atención Psicológica en Cáncer',
        descripcionResumida: 'Acompañamiento psicológico a pacientes oncológicas y sobrevivientes de cáncer.',
        descripcionCompleta: 'Brindar atención psicológica a las pacientes en diagnósticos de cáncer u otras enfermedades sobrevivientes, para la superación de dicha etapa.',
        metaAnual: 300,
        requiereSoporteFisico: true
      },
      {
        id: 'p04-act02',
        codigo: '02-JORNADAS ATENCIÓN INTEGRAL',
        tituloSidebar: '02-Jornadas de Salud',
        nombre: '02 - Jornadas de Atención Social Integral',
        descripcionResumida: 'Jornadas comunitarias de salud integral para mujeres en todas las etapas de la vida.',
        descripcionCompleta: 'Realizar jornadas de atención social integral a la mujer en todas las etapas de su vida, con perspectiva de genero, clase, etnia y patria, en articulación con la secretaria del poder popular para la salud.',
        metaAnual: 500,
        requiereSoporteFisico: true
      },
      {
        id: 'p04-act03',
        codigo: '03-SERVICIO MÉDICO GINECOLÓGICO',
        tituloSidebar: '03-Ginecología y Ecos',
        nombre: '03 - Servicio Ginecológico y Citologías',
        descripcionResumida: 'Consultas ginecológicas, ecografías, citologías y prevención de cáncer de cuello y mama.',
        descripcionCompleta: 'Prestar servicio médico de ginecología, obstetricia y medicina general, enfocando en la detección temprana y prevención del cancer de mama, cuello uterino y ovarios, realizando exámenes como ultrasonidos (partes blandas, tiroides, mamario, abdominal, renal y prostatico), citologías y planificación familiar.',
        metaAnual: 800,
        requiereSoporteFisico: true
      },
      {
        id: 'p04-act04',
        codigo: '04-EXÁMENES Y MEDICAMENTOS',
        tituloSidebar: '04-Exámenes y Fármacos',
        nombre: '04 - Apoyo en Exámenes y Medicamentos',
        descripcionResumida: 'Suministro de fármacos, insumos médicos y exámenes de laboratorio a bajo costo.',
        descripcionCompleta: 'Apoyar con exámenes, medicamentos e insumos farmacéuticos de bajo y mediano costo para garantizar la salud integral de las mujeres.',
        metaAnual: 650,
        requiereSoporteFisico: true
      },
      {
        id: 'p04-act05',
        codigo: '05-CAPTACIÓN GESTANTES Y LACTANTES',
        tituloSidebar: '05-Gestantes y Lactantes',
        nombre: '05 - Captación de Gestantes y Lactantes',
        descripcionResumida: 'Captación y formación preventiva comunitaria para futuras madres y período de lactancia.',
        descripcionCompleta: 'Captar y formar a las mujeres gestantes y lactantes del estado Lara en articulación con el poder popular organizado y equipo de salud.',
        metaAnual: 450,
        requiereSoporteFisico: true
      },
      {
        id: 'p04-act06',
        codigo: '06-DONACIONES KITS MATERNOS',
        tituloSidebar: '06-Kits y Canastillas',
        nombre: '06 - Donaciones de Canastillas Maternas',
        descripcionResumida: 'Dotación gratuita de kits materno-infantiles, canastillas y pañales para recién nacidos.',
        descripcionCompleta: 'Realizar donaciones de kit maternos infantil, canastillas, entre otros a mujeres gestantes y lactantes del Estado Lara.',
        metaAnual: 350,
        requiereSoporteFisico: true
      },
      {
        id: 'p04-act07',
        codigo: '07-PREVENCIÓN EMBARAZO TEMPRANO',
        tituloSidebar: '07-Prevención Embarazo',
        nombre: '07 - Prevención de Embarazo Precoz',
        descripcionResumida: 'Talleres formativos en liceos y comunidades para reducir el embarazo adolescente.',
        descripcionCompleta: 'Efectuar talleres y jornadas para la prevención y reducción del embarazo a temprana edad y en la adolescencia de la mano con los Centros Educativos, la Secretaria de Educación del Estado Lara, MMEPP de Educación y ministerios de comunas.',
        metaAnual: 400,
        requiereSoporteFisico: true
      },
      {
        id: 'p04-act08',
        codigo: '08-AMOR PROPIO Y AUTOCUIDADO',
        tituloSidebar: '08-Amor Propio y Deporte',
        nombre: '08 - Amor Propio, Recreación y Paz',
        descripcionResumida: 'Actividades recreativas, autocuidado y salud mental para redes de apoyo comunitario.',
        descripcionCompleta: 'Atender a las mujeres con actividades para incentivar el amor propio, autocuidado, atención social recreativa y deportiva que permitan fortalecer la salud mental, la sociedad de paz, promoviendo redes de apoyo psicosocial a nivel comunal.',
        metaAnual: 500,
        requiereSoporteFisico: true
      },
      {
        id: 'p04-act09',
        codigo: '09-FECHAS EMBLEMÁTICAS',
        tituloSidebar: '09-Efemérides y Sororidad',
        nombre: '09 - Fechas Emblemáticas y Sororidad',
        descripcionResumida: 'Conmemoración institucional de fechas emblemáticas de la mujer y red de sororidad.',
        descripcionCompleta: 'Festejar la conmemoracion de las fechas emblematicas en el marco de la mujer, reconociendo su papel fundamental en la sociedad y contruyendo una red de sororidad, donde cada mujer se sienta vista, escuchada y apoyada por otras.',
        metaAnual: 250,
        requiereSoporteFisico: true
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
    actividades: [
      {
        id: 'p05-act02',
        codigo: '02-CAPTACIÓN FICHA TÉCNICA',
        tituloSidebar: '02-Ficha Técnica Gestantes',
        nombre: '02 - Captación y Ficha Técnica Maternal',
        descripcionResumida: 'Captación y levantamiento de ficha técnica para futuras madres en la casa de paso.',
        descripcionCompleta: 'Realizar la captación, levantamiento de ficha técnica a las futuras madres para la atención personalizada y eficiente dentro de la casa de paso.',
        metaAnual: 200,
        requiereSoporteFisico: true
      },
      {
        id: 'p05-act03',
        codigo: '03-FORMACIÓN Y ACOMPAÑAMIENTO',
        tituloSidebar: '03-Círculos Gestacionales',
        nombre: '03 - Formación y Círculos Gestacionales',
        descripcionResumida: 'Acompañamiento psicológico, legal y capacitación productiva pre y postnatal.',
        descripcionCompleta: 'Impartir formación, acompañamiento psicologico, legal, asi como la capacitación productiva en los circulos de apoyos gestacional, en articulación con el poder popular organizado y equipo de salud.',
        metaAnual: 300,
        requiereSoporteFisico: true
      },
      {
        id: 'p05-act04',
        codigo: '04-PUBLICIDAD COMUNICACIONAL',
        tituloSidebar: '04-Difusión Municipios Foráneos',
        nombre: '04 - Difusión y Pernocta Foránea',
        descripcionResumida: 'Difusión de servicios para pernocta de embarazadas de municipios foráneos.',
        descripcionCompleta: 'Promover la publicidad comunicacional de la casa de paso, para que las mujeres que vienen de Municipios Foráneos tengan conocimiento de la existencia de la misma, y pernoten cuando se encuentre en el proceso de parto.',
        metaAnual: 150,
        requiereSoporteFisico: true
      },
      {
        id: 'p05-act05',
        codigo: '05-NUTRICIÓN GESTANTES RESIDENTES',
        tituloSidebar: '05-Nutrición y Dietas Balanceadas',
        nombre: '05 - Nutrición Balanceada y Salud Fetal',
        descripcionResumida: 'Alimentación calórica y educación nutricional para gestantes residentes.',
        descripcionCompleta: 'Garantizar una nutrición adecuada y variada a las mujeres gestantes residentes, que salgan de sus consutas pre- natales proveyendo comida balanceadas que cubran sus necesidades calóricas y nutrientes escenciales, y educándolas sobre hábitos alimenticios saludables.',
        metaAnual: 450,
        requiereSoporteFisico: true
      }
    ]
  }
];

export const MUNICIPIOS_LARA = [
  {
    id: 'mun-iribarren',
    nombre: 'Iribarren (Barquisimeto)',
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
    parroquias: [
      { id: 'parr-quebrada-honda-guache', nombre: 'Quebrada Honda de Guache', comunas: [] },
      { id: 'parr-pio-tamayo', nombre: 'Pío Tamayo', comunas: ['Comuna Cafetalera de Sanare'] },
      { id: 'parr-yacambu', nombre: 'Yacambú', comunas: [] }
    ]
  },
  {
    id: 'mun-crespo',
    nombre: 'Crespo (Duaca)',
    parroquias: [
      { id: 'parr-freitez', nombre: 'Freitez', comunas: ['Comuna Duaca Revolucionaria', 'Comuna Valle de Duaca'] },
      { id: 'parr-jose-maria-blanco', nombre: 'José María Blanco', comunas: [] }
    ]
  },
  {
    id: 'mun-jimenez',
    nombre: 'Jiménez (Quíbor)',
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
    parroquias: [
      { id: 'parr-agua-viva', nombre: 'Agua Viva', comunas: ['Comuna Tarabana', 'Comuna Manzano Verde'] },
      { id: 'parr-cabudare', nombre: 'Cabudare', comunas: ['Comuna Río Cenizo', 'Comuna Cabudare Centro'] },
      { id: 'parr-jose-g-bastidas', nombre: 'José Gregorio Bastidas', comunas: ['Comuna El Recreo', 'Comuna La Piedad Fértil'] }
    ]
  },
  {
    id: 'mun-simon-planas',
    nombre: 'Simón Planas (Sarare)',
    parroquias: [
      { id: 'parr-gustavo-vegas-leon', nombre: 'Gustavo Vegas León', comunas: [] },
      { id: 'parr-sarare', nombre: 'Sarare', comunas: ['Comuna El Maizal'] },
      { id: 'parr-buria', nombre: 'Buría', comunas: [] }
    ]
  },
  {
    id: 'mun-torres',
    nombre: 'Torres (Carora)',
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
    parroquias: [
      { id: 'parr-xaguas', nombre: 'Xaguas (Baragua)', comunas: [] },
      { id: 'parr-siquisique', nombre: 'Siquisique (Siquisique)', comunas: ['Comuna Siquisique Productiva'] },
      { id: 'parr-san-miguel-urdaneta', nombre: 'San Miguel (Aguada Grande)', comunas: [] },
      { id: 'parr-moroturo', nombre: 'Moroturo (Santa Inés)', comunas: [] }
    ]
  }
];

export const USUARIOS_MOCK = [
  {
    id: 'usr-admin-1',
    cedula: 'V-12345678',
    email: 'admin@iremujer.gob.ve',
    nombre: 'Dra. Carmen Alvarado',
    rol: 'Admin',
    cargo: 'Directora General de Planificación y Estadísticas',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    departamento: 'Despacho Institucional'
  },
  {
    id: 'usr-trab-1',
    cedula: 'V-24567890',
    email: 'trabajador@iremujer.gob.ve',
    nombre: 'Lcda. María Mendoza',
    rol: 'Trabajador',
    cargo: 'Promotora Social - Atención Mamá Rosa',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    departamento: 'Coordinación Mamá Rosa'
  },
  {
    id: 'usr-trab-2',
    cedula: 'V-20112233',
    email: 'yulisbeth.perez@iremujer.gob.ve',
    nombre: 'Abg. Yulisbeth Pérez',
    rol: 'Trabajador',
    cargo: 'Asesora Jurídica - Defensa de la Mujer',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    departamento: 'Consultoría Jurídica Mamá Rosa'
  }
];

export const REPORTES_INICIALES = [
  {
    id: 'REP-2026-001',
    programaId: 'prog-01',
    actividadId: 'p01-act01',
    actividadCodigo: '01-ATENCIÓN AL CIUDADANO',
    fecha: '2026-11-23',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Iribarren (Barquisimeto)',
    parroquia: 'Catedral',
    comuna: 'Comuna Trinitarias',
    direccionLugar: 'Sede Central Iremujer, Taquilla de Atención, Carrera 19 con Calle 25',
    responsables: ['Dra. Carmen Alvarado'],
    responsablePrincipal: 'Dra. Carmen Alvarado',
    detalles: {
      tipoCaso: 'Recepción de solicitudes ciudadanas y canalizaciones',
      observacion: 'Atención presencial en taquilla institucional de Iremujer.'
    },
    totalBeneficiarios: 48,
    estado: 'ENTREGADO',
    requiereSoporteFisico: false,
    creadoEn: '2026-11-23T08:30:00Z'
  },
  {
    id: 'REP-2026-002',
    programaId: 'prog-02',
    actividadId: 'p02-act03',
    actividadCodigo: '03-COMITÉ MUJERES',
    fecha: '2026-11-20',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Iribarren (Barquisimeto)',
    parroquia: 'Guerrera Ana Soto',
    comuna: 'Comuna Batalla de los Horcones',
    direccionLugar: 'Casa Comunal del Oeste, Sector El Garabatal',
    responsables: ['Lcda. María Mendoza'],
    responsablePrincipal: 'Lcda. María Mendoza',
    detalles: {
      observacion: 'Conformación de 3 comités de mujeres en asamblea popular.'
    },
    totalBeneficiarios: 65,
    estado: 'ENTREGADO',
    requiereSoporteFisico: true,
    soporteFisicoFecha: '2026-11-21',
    soporteFisicoRecibidoPor: 'Dra. Carmen Alvarado',
    creadoEn: '2026-11-20T11:00:00Z'
  },
  {
    id: 'REP-2026-003',
    programaId: 'prog-02',
    actividadId: 'p02-act04',
    actividadCodigo: '04-ORIEN. PSICO Y LEGAL',
    fecha: '2026-11-21',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Iribarren (Barquisimeto)',
    parroquia: 'Concepción',
    comuna: 'Comuna Obelisco Heroico',
    direccionLugar: 'Base de Misiones El Obelisco, Salón de Usos Múltiples',
    responsables: ['Lcda. María Mendoza', 'Abg. Yulisbeth Pérez'],
    responsablePrincipal: 'Lcda. María Mendoza',
    detalles: {
      area: 'Orientación Legal y Psicológica Combinada',
      tipoCaso: 'Violencia psicológica y asesoría de manutención',
      observacion: 'Atención individualizada y seguimiento psicosocial.'
    },
    totalBeneficiarios: 28,
    estado: 'PENDIENTE',
    requiereSoporteFisico: true,
    creadoEn: '2026-11-21T14:30:00Z'
  },
  {
    id: 'REP-2026-004',
    programaId: 'prog-03',
    actividadId: 'p03-act02',
    actividadCodigo: '02-DONACIONES ECONÓMICAS',
    fecha: '2026-11-19',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Torres (Carora)',
    parroquia: 'Trinidad Samuel',
    comuna: 'Comuna Carora Heroica',
    direccionLugar: 'Casa de la Mujer Caroreña, Calle Bolívar con Comercio',
    responsables: ['Abg. Yulisbeth Pérez'],
    responsablePrincipal: 'Abg. Yulisbeth Pérez',
    detalles: {
      tipoInsumo: 'Kit textil de costura y telas para confección',
      cedulaResponsable: 'V-15.654.890',
      emprendimiento: 'Confecciones Renacer Femenino'
    },
    totalBeneficiarios: 15,
    estado: 'PENDIENTE',
    requiereSoporteFisico: true,
    creadoEn: '2026-11-19T10:45:00Z'
  },
  {
    id: 'REP-2026-005',
    programaId: 'prog-04',
    actividadId: 'p04-act03',
    actividadCodigo: '03-SERVICIO MÉDICO GINECOLÓGICO',
    fecha: '2026-11-22',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Jiménez (Quíbor)',
    parroquia: 'Juan Bautista Rodríguez',
    comuna: 'Comuna Tierra Viva Quíbor',
    direccionLugar: 'Hospital Dr. Baudilio Lara, Área de Consulta Ginecológica',
    responsables: ['Dra. Carmen Alvarado', 'Lcda. María Mendoza'],
    responsablePrincipal: 'Dra. Carmen Alvarado',
    detalles: {
      tipoCaso: 'Pesquisa citológica, ecografías y consulta médica ginecológica',
      observacion: 'Jornada médica en conjunto con el Hospital Dr. Baudilio Lara.'
    },
    totalBeneficiarios: 74,
    estado: 'ENTREGADO',
    requiereSoporteFisico: true,
    soporteFisicoFecha: '2026-11-23',
    soporteFisicoRecibidoPor: 'Dra. Carmen Alvarado',
    creadoEn: '2026-11-22T15:00:00Z'
  },
  {
    id: 'REP-2026-006',
    programaId: 'prog-04',
    actividadId: 'p04-act01',
    actividadCodigo: '01-ATENCIÓN PSICOLÓGICA CÁNCER',
    fecha: '2026-11-18',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Palavecino (Cabudare)',
    parroquia: 'José Gregorio Bastidas',
    comuna: 'Comuna El Recreo',
    direccionLugar: 'Ambulatorio Urbano Don Felipe Ponte, Cabudare Centro',
    responsables: ['Lcda. María Mendoza'],
    responsablePrincipal: 'Lcda. María Mendoza',
    detalles: {
      tipoCaso: 'Acompañamiento psicológico y terapia de resiliencia',
      observacion: 'Círculo de apoyo emocional para pacientes en remisión y tratamiento.'
    },
    totalBeneficiarios: 19,
    estado: 'PENDIENTE',
    requiereSoporteFisico: true,
    creadoEn: '2026-11-18T10:00:00Z'
  },
  {
    id: 'REP-2026-007',
    programaId: 'prog-05',
    actividadId: 'p05-act02',
    actividadCodigo: '02-CAPTACIÓN FICHA TÉCNICA',
    fecha: '2026-11-21',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Morán (El Tocuyo)',
    parroquia: 'Bolívar (El Tocuyo)',
    comuna: 'Comuna Ciudad Madre',
    direccionLugar: 'Casa de Paso Maternal Iremujer, Calle Principal El Tocuyo',
    responsables: ['Lcda. María Mendoza'],
    responsablePrincipal: 'Lcda. María Mendoza',
    detalles: {
      tipoCaso: 'Levantamiento de ficha clínica y registro de ingreso',
      observacion: 'Captación de gestante foránea para estadía segura previa al parto.'
    },
    totalBeneficiarios: 12,
    estado: 'ENTREGADO',
    requiereSoporteFisico: true,
    soporteFisicoFecha: '2026-11-22',
    soporteFisicoRecibidoPor: 'Dra. Carmen Alvarado',
    creadoEn: '2026-11-21T13:00:00Z'
  },
  {
    id: 'REP-2026-008',
    programaId: 'prog-01',
    actividadId: 'p01-act01',
    actividadCodigo: '01-ATENCIÓN AL CIUDADANO',
    fecha: '2026-11-22',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Iribarren (Barquisimeto)',
    parroquia: 'Concepción',
    comuna: 'Sin Comuna Asignada',
    direccionLugar: 'Taquilla Central Iremujer, Carrera 19',
    responsables: ['Dra. Carmen Alvarado'],
    responsablePrincipal: 'Dra. Carmen Alvarado',
    descripcion: 'Orientación jurídica inicial a ciudadana sobre manutención familiar',
    detalles: { observacion: 'Orientación jurídica inicial a ciudadana sobre manutención familiar' },
    totalBeneficiarios: 15,
    estado: 'ENTREGADO',
    requiereSoporteFisico: false,
    creadoEn: '2026-11-22T09:00:00Z'
  },
  {
    id: 'REP-2026-009',
    programaId: 'prog-01',
    actividadId: 'p01-act01',
    actividadCodigo: '01-ATENCIÓN AL CIUDADANO',
    fecha: '2026-11-21',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Palavecino (Cabudare)',
    parroquia: 'Cabudare',
    comuna: 'Comuna Cabudare Centro',
    direccionLugar: 'Jornada Móvil de Atención en Plaza Bolívar de Cabudare',
    responsables: ['Abg. Sofía Pérez'],
    responsablePrincipal: 'Abg. Sofía Pérez',
    descripcion: 'Recepción de solicitudes de apoyo de salud y medicamentos',
    detalles: { observacion: 'Recepción de solicitudes de apoyo de salud y medicamentos' },
    totalBeneficiarios: 22,
    estado: 'ENTREGADO',
    requiereSoporteFisico: false,
    creadoEn: '2026-11-21T11:00:00Z'
  },
  {
    id: 'REP-2026-010',
    programaId: 'prog-01',
    actividadId: 'p01-act01',
    actividadCodigo: '01-ATENCIÓN AL CIUDADANO',
    fecha: '2026-11-19',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Iribarren (Barquisimeto)',
    parroquia: 'Santa Rosa',
    comuna: 'Comuna Santa Rosa Vence',
    direccionLugar: 'Ambulatorio Urbano de Santa Rosa',
    responsables: ['Lcda. María Mendoza'],
    responsablePrincipal: 'Lcda. María Mendoza',
    descripcion: 'Canalización de casos y orientación preventiva biopsicosocial',
    detalles: { observacion: 'Canalización de casos y orientación preventiva biopsicosocial' },
    totalBeneficiarios: 18,
    estado: 'ENTREGADO',
    requiereSoporteFisico: false,
    creadoEn: '2026-11-19T14:30:00Z'
  },
  {
    id: 'REP-2026-011',
    programaId: 'prog-01',
    actividadId: 'p01-act01',
    actividadCodigo: '01-ATENCIÓN AL CIUDADANO',
    fecha: '2026-11-17',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Torres (Carora)',
    parroquia: 'Trinidad Samuel (Carora)',
    comuna: 'Comuna Carora Libre',
    direccionLugar: 'Base de Misiones Carora Histórica',
    responsables: ['Abg. Sofía Pérez'],
    responsablePrincipal: 'Abg. Sofía Pérez',
    descripcion: 'Taquilla comunal itinerante de atención a denuncias y orientación legal',
    detalles: { observacion: 'Taquilla comunal itinerante de atención a denuncias y orientación legal' },
    totalBeneficiarios: 26,
    estado: 'ENTREGADO',
    requiereSoporteFisico: false,
    creadoEn: '2026-11-17T10:15:00Z'
  },
  {
    id: 'REP-2026-012',
    programaId: 'prog-01',
    actividadId: 'p01-act01',
    actividadCodigo: '01-ATENCIÓN AL CIUDADANO',
    fecha: '2026-11-15',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Iribarren (Barquisimeto)',
    parroquia: 'Unión',
    comuna: 'Comuna Unión Patriótica',
    direccionLugar: 'Casa Comunal Barrio Unión, Sector 2',
    responsables: ['Dra. Carmen Alvarado'],
    responsablePrincipal: 'Dra. Carmen Alvarado',
    descripcion: 'Recepción de cartas y trámites de ayudas sociales institucionales',
    detalles: { observacion: 'Recepción de cartas y trámites de ayudas sociales institucionales' },
    totalBeneficiarios: 34,
    estado: 'ENTREGADO',
    requiereSoporteFisico: false,
    creadoEn: '2026-11-15T09:45:00Z'
  },
  {
    id: 'REP-2026-013',
    programaId: 'prog-01',
    actividadId: 'p01-act01',
    actividadCodigo: '01-ATENCIÓN AL CIUDADANO',
    fecha: '2026-11-12',
    mes: 'Noviembre',
    trimestre: 'T4',
    semestre: 'S2',
    municipio: 'Jiménez (Quíbor)',
    parroquia: 'Juan Bautista Rodríguez (Quíbor)',
    comuna: 'Comuna Tintorero Florece',
    direccionLugar: 'Plaza Bolívar de Quíbor, Punto de Atención',
    responsables: ['Lcda. María Mendoza'],
    responsablePrincipal: 'Lcda. María Mendoza',
    descripcion: 'Atención a ciudadanas sobre programas socioproductivos',
    detalles: { observacion: 'Atención a ciudadanas sobre programas socioproductivos' },
    totalBeneficiarios: 20,
    estado: 'ENTREGADO',
    requiereSoporteFisico: false,
    creadoEn: '2026-11-12T11:00:00Z'
  }
];
