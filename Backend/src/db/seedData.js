// Datos iniciales institucionales de IREMUJER (Estado Bolivariano de Lara) — Plan Operativo Anual 2027

export const EVENTO_CONTEO_CODIGOS = new Set([
  '010001', '010002', '010003', '010004', '010006', '010008', '010009', '010010', '010011',
  '020001', '020004', '020005', '020006', '020007', '020008', '020009', '020010', '020011',
  '030002', '030004', '030005',
  '040009', '040010',
  '050001', '050002', '050005', '050006', '050007'
]);

export const PROGRAMAS_SEED = [
  {
    id: 'prog-01',
    codigo: 'PROGRAMA 01',
    nombre: 'Gestión Administrativa',
    descripcion: 'Dirección, planificación, talento humano, finanzas, comunicación y atención ciudadana. Responsable: Sagrario López — Presidenta (E) de IREMUJER.',
    icono: 'bi-building-gear',
    color: '#3B82F6',
    orden: 1,
    actividades: [
      {
        id: 'p01-010001',
        codigo: '010001',
        tituloSidebar: '010001-Nómina y Sueldos',
        nombre: '010001 - Pago de Sueldos, Salarios y Beneficios',
        descripcionResumida: 'Garantizar el pago de sueldos, salarios y beneficios socioeconómicos de ley.',
        descripcionCompleta: 'Garantizar el pago de sueldos y salarios, así como todos los beneficios socioeconómicos de ley y otros compromisos a todos los trabajadores adscritos a la institución.',
        metaAnual: 36,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Nómina',
        responsableUnidad: 'Rosmary Matos — Dirección de Talento Humano',
        orden: 1
      },
      {
        id: 'p01-010002',
        codigo: '010002',
        tituloSidebar: '010002-Materiales y Activos',
        nombre: '010002 - Adquisición de Materiales y Activos',
        descripcionResumida: 'Adquirir materiales, suministros y activos reales para el funcionamiento institucional.',
        descripcionCompleta: 'Adquirir materiales, suministros y activos reales, necesarios para el buen funcionamiento de la institución.',
        metaAnual: 51,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Adquisición',
        responsableUnidad: 'Mariana Camacho — Dirección de Administración y Finanzas',
        orden: 2
      },
      {
        id: 'p01-010003',
        codigo: '010003',
        tituloSidebar: '010003-Servicios Básicos',
        nombre: '010003 - Pago de Servicios Básicos y Gastos',
        descripcionResumida: 'Cancelar servicios básicos y gastos administrativos de funcionamiento.',
        descripcionCompleta: 'Cancelar el pago de los servicios básicos y otros gastos administrativos generados por el funcionamiento de la institución.',
        metaAnual: 60,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Servicio',
        responsableUnidad: 'Mariana Camacho — Dirección de Administración y Finanzas',
        orden: 3
      },
      {
        id: 'p01-010004',
        codigo: '010004',
        tituloSidebar: '010004-Mantenimiento',
        nombre: '010004 - Contratación de Mantenimiento y Reparaciones',
        descripcionResumida: 'Contratar servicios de mantenimiento, reparaciones y otros requeridos.',
        descripcionCompleta: 'Contratar los servicios de mantenimiento, reparaciones y otros servicios requeridos para el buen funcionamiento de la institución.',
        metaAnual: 10,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Servicio de Mantenimiento',
        responsableUnidad: 'Mariana Camacho — Dirección de Administración y Finanzas',
        orden: 4
      },
      {
        id: 'p01-010005',
        codigo: '010005',
        tituloSidebar: '010005-Capacitación Personal',
        nombre: '010005 - Capacitación y Formación del Personal',
        descripcionResumida: 'Capacitar al personal mediante talleres o cursos para mejorar el desempeño.',
        descripcionCompleta: 'Capacitar al personal mediante talleres o cursos para el mejoramiento del buen desempeño laboral.',
        metaAnual: 16,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Persona Capacitada',
        responsableUnidad: 'Rosmary Matos — Dirección de Talento Humano',
        orden: 5
      },
      {
        id: 'p01-010006',
        codigo: '010006',
        tituloSidebar: '010006-Comunicación y Prensa',
        nombre: '010006 - Difusión Institucional y Redes Sociales',
        descripcionResumida: 'Difundir gestión institucional, ruedas de prensa, coberturas y material POP.',
        descripcionCompleta: 'Difundir información relacionada con la gestión institucional en diferentes medios de información o comunicación. Organizar rueda de prensa en fechas claves, entrevistas y coberturas audiovisual. Diseñar material POP, pendones, afiches y certificados.',
        metaAnual: 576,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Publicación',
        responsableUnidad: 'Yoshi Álvarez — Dirección de Comunicación y Redes Sociales',
        orden: 6
      },
      {
        id: 'p01-010007',
        codigo: '010007',
        tituloSidebar: '010007-Atención Ciudadana',
        nombre: '010007 - Atención al Ciudadano y Solicitudes',
        descripcionResumida: 'Atender denuncias, quejas, reclamos y solicitudes generales de forma oportuna.',
        descripcionCompleta: 'Atender a los ciudadanos y ciudadanas de forma oportuna las denuncias, quejas, reclamos y solicitudes en general que presenta en la institución.',
        metaAnual: 12,
        requiereSoporteFisico: false,
        soloAdmin: false,
        unidadMedidaTexto: 'Persona Atendida',
        responsableUnidad: 'Servicio de Atención Ciudadana',
        orden: 7
      },
      {
        id: 'p01-010008',
        codigo: '010008',
        tituloSidebar: '010008-Seguimiento Metas',
        nombre: '010008 - Seguimiento y Control de Metas Presupuestarias',
        descripcionResumida: 'Seguimiento, evaluación y control de metas físicas y financieras.',
        descripcionCompleta: 'Realizar el seguimiento, evaluación y control de las metas físicas y financieras del presupuesto de la institución.',
        metaAnual: 5,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Informe Trimestral',
        responsableUnidad: 'Ámbar Romero — Dirección de Planificación, Presupuesto y Organización',
        orden: 8
      },
      {
        id: 'p01-010009',
        codigo: '010009',
        tituloSidebar: '010009-Asesoría Jurídica',
        nombre: '010009 - Asesoría y Asistencia Jurídica Institucional',
        descripcionResumida: 'Asesorar en asuntos jurídicos, convenios, contratos y procesos legales.',
        descripcionCompleta: 'Asesorar y asistir a las unidades en asuntos jurídicos. Realizar y contestar demandas, recursos judiciales o administrativos, oponer y contestar cuestiones previas, convenir, desistir, transigir, darse por citada o notificada en nombre del instituto. Visar, redactar, elaborar y revisar convenios y contratos que deban ser suscritos por IREMUJER.',
        metaAnual: 60,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Asesoría',
        responsableUnidad: 'Angie Cordero — Directora de Asesoría Jurídica',
        orden: 9
      },
      {
        id: 'p01-010010',
        codigo: '010010',
        tituloSidebar: '010010-Auditoría Interna',
        nombre: '010010 - Verificación y Actuaciones Fiscales',
        descripcionResumida: 'Verificar y examinar trámites administrativos mediante actuaciones fiscales.',
        descripcionCompleta: 'Verificar y examinar los trámites administrativos a través de actuaciones fiscales de acuerdo a las normativas vigentes.',
        metaAnual: 4,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Informe',
        responsableUnidad: 'Auditoría Interna',
        orden: 10
      },
      {
        id: 'p01-010011',
        codigo: '010011',
        tituloSidebar: '010011-Depreciación Activos',
        nombre: '010011 - Registro de Depreciación y Amortizaciones',
        descripcionResumida: 'Registrar mensualmente depreciación y amortizaciones de activos.',
        descripcionCompleta: 'Registrar mensualmente el gasto de la depreciación y amortizaciones de los activos de la institución.',
        metaAnual: 12,
        requiereSoporteFisico: false,
        soloAdmin: true,
        unidadMedidaTexto: 'Registro',
        responsableUnidad: 'Coordinación de Contabilidad',
        orden: 11
      }
    ]
  },
  {
    id: 'prog-02',
    codigo: 'PROGRAMA 02',
    nombre: 'Justicia y Amparo "Doña Violeta Ana María Campos"',
    descripcion: 'Atención, protección legal, acompañamiento psicológico, prevención y articulación contra la violencia. Responsable: Sagrario López — Presidenta (E) de IREMUJER.',
    icono: 'bi-heart-pulse-fill',
    color: '#EC4899',
    orden: 2,
    actividades: [
      {
        id: 'p02-020001',
        codigo: '020001',
        tituloSidebar: '020001-Alianzas de Género',
        nombre: '020001 - Alianzas con Entes del Estado y Movimientos',
        descripcionResumida: 'Consolidar alianzas para articular políticas públicas de género.',
        descripcionCompleta: 'Gestionar y consolidar alianzas con entes del Estado, ministerios y movimientos sociales para la articulación de políticas públicas de género y la optimización de los canales de atención y protección a la mujer larense.',
        metaAnual: 36,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mesa de trabajo',
        responsableUnidad: 'Francis Vivas — Dirección de Relaciones Interinstitucionales',
        orden: 1
      },
      {
        id: 'p02-020002',
        codigo: '020002',
        tituloSidebar: '020002-Atención Violencia',
        nombre: '020002 - Atención Legal, Psicológica y Acompañamiento',
        descripcionResumida: 'Orientación y acompañamiento a mujeres víctimas de violencia machista.',
        descripcionCompleta: 'Brindar atención, orientación, acompañamiento y seguimiento legal y/o psicológico (clínico y social) a mujeres víctimas de violencia machista, incluyendo acompañamiento presencial en la tramitación de denuncias ante los órganos receptores, velando por el debido proceso, celeridad procesal y no revictimización.',
        metaAnual: 864,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Paula López — Dirección de Diagnóstico y Atención Multidisciplinaria',
        orden: 2
      },
      {
        id: 'p02-020003',
        codigo: '020003',
        tituloSidebar: '020003-Jornadas Derechos',
        nombre: '020003 - Jornadas Socioeducativas y ABC de la Denuncia',
        descripcionResumida: 'Talleres comunitarios y universitarios sobre derechos de las mujeres.',
        descripcionCompleta: 'Desarrollar jornadas socioeducativas y talleres en comunidades y espacios universitarios sobre derechos de las mujeres, prevención, desnaturalización de patrones patriarcales, el ABC de la denuncia y difusión de la ley especial.',
        metaAnual: 1200,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Paula López — Dirección de Diagnóstico y Atención Multidisciplinaria',
        orden: 3
      },
      {
        id: 'p02-020004',
        codigo: '020004',
        tituloSidebar: '020004-Mesas Órganos Den.',
        nombre: '020004 - Mesas con Órganos Receptores de Denuncia',
        descripcionResumida: 'Unificar protocolos de respuesta rápida y trato empático.',
        descripcionCompleta: 'Coordinar mesas de trabajo interinstitucionales con los órganos receptores de denuncia para unificar protocolos de respuesta rápida, trato empático y articulación efectiva frente a la violencia.',
        metaAnual: 6,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mesas de Trabajo',
        responsableUnidad: 'Francis Vivas — Dirección de Relaciones Interinstitucionales',
        orden: 4
      },
      {
        id: 'p02-020005',
        codigo: '020005',
        tituloSidebar: '020005-Red de Apoyo',
        nombre: '020005 - Red de Apoyo Solidario y Puntos Violetas',
        descripcionResumida: 'Consolidar red de apoyo entre sobrevivientes y Puntos Violetas.',
        descripcionCompleta: 'Crear y consolidar red de apoyo solidario y contención psicológica entre mujeres sobrevivientes para romper el círculo de la violencia, activando protocolos de respuesta territorial y Puntos Violetas de concienciación y movilización.',
        metaAnual: 12,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Reunión',
        responsableUnidad: 'Paula López — Dirección de Diagnóstico y Atención Multidisciplinaria',
        orden: 5
      },
      {
        id: 'p02-020006',
        codigo: '020006',
        tituloSidebar: '020006-Formación Hombres',
        nombre: '020006 - Deconstrucción de Patrones Machistas',
        descripcionResumida: 'Formación socioeducativa dirigida a hombres imputados o procesados.',
        descripcionCompleta: 'Desarrollar programas formales de formación socioeducativa, sensibilización y deconstrucción de patrones machistas dirigidos a hombres imputados, procesados o sentenciados por delitos menores de violencia de género.',
        metaAnual: 10,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Formación',
        responsableUnidad: 'Paula López — Dirección de Diagnóstico y Atención Multidisciplinaria',
        orden: 6
      },
      {
        id: 'p02-020007',
        codigo: '020007',
        tituloSidebar: '020007-Apoyo Cáncer',
        nombre: '020007 - Apoyo Psicológico en Cáncer y Crónicas',
        descripcionResumida: 'Apoyo psicológico a sobrevivientes de cáncer y sus cuidadoras.',
        descripcionCompleta: 'Proveer programas de apoyo psicológico especializados a sobrevivientes de cáncer y enfermedades crónicas de alto impacto, así como a sus cuidadoras primarias y red familiar, mitigando la sobrecarga emocional del entorno de cuidado.',
        metaAnual: 24,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Taller',
        responsableUnidad: 'Paula López — Dirección de Diagnóstico y Atención Multidisciplinaria',
        orden: 7
      },
      {
        id: 'p02-020008',
        codigo: '020008',
        tituloSidebar: '020008-Justicia Restaur.',
        nombre: '020008 - Acompañamiento a Madres y Cuidadoras',
        descripcionResumida: 'Formación feminista y justicia restaurativa para madres y cuidadoras.',
        descripcionCompleta: 'Ejecutar un programa de acompañamiento psicosocial y formación con enfoque feminista y de justicia restaurativa para madres y cuidadoras de adolescentes en procesos judiciales o socioeducativos, fortaleciendo redes de crianza respetuosa y reinserción.',
        metaAnual: 12,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Taller',
        responsableUnidad: 'Paula López — Dirección de Diagnóstico y Atención Multidisciplinaria',
        orden: 8
      },
      {
        id: 'p02-020009',
        codigo: '020009',
        tituloSidebar: '020009-Centros Penitenc.',
        nombre: '020009 - Atención a Mujeres Privadas de Libertad',
        descripcionResumida: 'Asistencia social, psicológica y legal en centros penitenciarios.',
        descripcionCompleta: 'Brindar asistencia social, contención psicológica y orientación legal personalizada, integradas con talleres formativos, a las mujeres recluidas en centros penitenciarios del estado Lara, garantizando el resguardo de sus derechos humanos.',
        metaAnual: 4,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Jornada',
        responsableUnidad: 'Paula López — Dirección de Diagnóstico y Atención Multidisciplinaria',
        orden: 9
      },
      {
        id: 'p02-020010',
        codigo: '020010',
        tituloSidebar: '020010-Mes Violeta',
        nombre: '020010 - Movilizaciones Salud Mental Mes Violeta',
        descripcionResumida: 'Promoción de salud mental y concienciación en el Mes Violeta.',
        descripcionCompleta: 'Planificar, coordinar y ejecutar acciones concretas y movilizaciones masivas orientadas a la promoción de la salud mental y la concienciación durante el Mes Violeta.',
        metaAnual: 1,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Jornada',
        responsableUnidad: 'Paula López — Dirección de Diagnóstico y Atención Multidisciplinaria',
        orden: 10
      },
      {
        id: 'p02-020011',
        codigo: '020011',
        tituloSidebar: '020011-Prevención PRETA',
        nombre: '020011 - Jornadas Prevención Embarazo Temprano (PRETA)',
        descripcionResumida: 'Talleres y círculos de orientación en liceos y comunidades.',
        descripcionCompleta: 'Desarrollar por parte del equipo de psicólogas de IREMUJER jornadas de formación, talleres vivenciales y círculos de orientación en liceos y comunidades, enmarcadas en los lineamientos del Plan Nacional de Prevención y Reducción del Embarazo a Temprana Edad y en la Adolescencia (PRETA).',
        metaAnual: 22,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Jornada',
        responsableUnidad: 'Paula López — Diagnóstico y Atención Multidisciplinaria / Anyela Cortez — Núcleos Territoriales',
        orden: 11
      }
    ]
  },
  {
    id: 'prog-03',
    codigo: 'PROGRAMA 03',
    nombre: 'Desarrollo Económico Productivo y Emprendedor de la Mujer Larense Nora Castañeda',
    descripcion: 'Formación, financiamiento, donación de insumos, expo ferias y alianzas productivas. Responsable: Sagrario López — Presidenta (E) de IREMUJER.',
    icono: 'bi-piggy-bank-fill',
    color: '#10B981',
    orden: 3,
    actividades: [
      {
        id: 'p03-030001',
        codigo: '030001',
        tituloSidebar: '030001-Talleres Oficios',
        nombre: '030001 - Talleres de Saberes Empíricos y Oficios',
        descripcionResumida: 'Talleres integrales con entrega bimensual de certificados.',
        descripcionCompleta: 'Ejecutar talleres integrales con entrega de certificados bimensual de saberes empíricos y oficios a las mujeres captadas en el estado Lara.',
        metaAnual: 1500,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Certificada',
        responsableUnidad: 'Sagrario López — Presidenta (E) del Instituto Regional de la Mujer',
        orden: 1
      },
      {
        id: 'p03-030002',
        codigo: '030002',
        tituloSidebar: '030002-Financiamiento',
        nombre: '030002 - Mesas Técnicas y Formalización de Proyectos',
        descripcionResumida: 'Evaluación y vinculación con la banca pública y privada.',
        descripcionCompleta: 'Realizar mesas técnicas sectorizadas y ruedas de vinculación para evaluar y formalizar proyectos, articulando financiamiento con la banca pública, privada y entes gubernamentales.',
        metaAnual: 2,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Proyecto formalizado',
        responsableUnidad: 'Sagrario López — Presidenta (E) del Instituto Regional de la Mujer',
        orden: 2
      },
      {
        id: 'p03-030003',
        codigo: '030003',
        tituloSidebar: '030003-Donación Insumos',
        nombre: '030003 - Donación de Materia Prima e Insumos',
        descripcionResumida: 'Respaldo de emprendimientos con insumos y equipos.',
        descripcionCompleta: 'Donar materia prima, insumos esenciales y equipos para respaldar de manera prioritaria los emprendimientos de las mujeres larenses en especial las formadas por nuestra institución y captadas en los territorios.',
        metaAnual: 300,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Beneficiada',
        responsableUnidad: 'Sagrario López — Presidenta (E) del Instituto Regional de la Mujer',
        orden: 3
      },
      {
        id: 'p03-030004',
        codigo: '030004',
        tituloSidebar: '030004-Expo Ferias',
        nombre: '030004 - Expo Ferias Territoriales y Plataforma Digital',
        descripcionResumida: 'Ferias comerciales y visibilidad digital de proyectos.',
        descripcionCompleta: 'Organizar expo ferias territoriales y activar la plataforma digital institucional para la comercialización directa y visibilidad de los proyectos.',
        metaAnual: 4,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Expo feria Realizada',
        responsableUnidad: 'Sagrario López — Presidenta (E) del Instituto Regional de la Mujer',
        orden: 4
      },
      {
        id: 'p03-030005',
        codigo: '030005',
        tituloSidebar: '030005-Enlaces Privados',
        nombre: '030005 - Alianzas con Sector Privado y Comunales',
        descripcionResumida: 'Enlaces para captar recursos y patrocinio de talleres.',
        descripcionCompleta: 'Promover enlaces con el sector privado y movimientos comunales para captar recursos, patrocinio de talleres y habilitación de espacios orientados a la autonomía económica.',
        metaAnual: 4,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Alianza',
        responsableUnidad: 'Sagrario López — Presidenta (E) del Instituto Regional de la Mujer',
        orden: 5
      }
    ]
  },
  {
    id: 'prog-04',
    codigo: 'PROGRAMA 04',
    nombre: 'Revolución Violeta por la Salud y Dignidad de las Mujeres: Argelia Laya',
    descripcion: 'Salud ginecológica, obstétrica, planificación familiar, despistaje y visitas domiciliarias. Responsable: Sagrario López — Presidenta (E) de IREMUJER.',
    icono: 'bi-hospital-fill',
    color: '#8B5CF6',
    orden: 4,
    actividades: [
      {
        id: 'p04-040001',
        codigo: '040001',
        tituloSidebar: '040001-Ginecología/ITS',
        nombre: '040001 - Consultas Ginecológicas, ITS y Citologías',
        descripcionResumida: 'Despistaje ITS, citologías y ecos pélvicos/transvaginales.',
        descripcionCompleta: 'Realizar consultas ginecológicas integrales con despistaje de ITS, toma de citologías y ecosonogramas pélvicos/transvaginales para la evaluación morfológica del útero y los ovarios, garantizando este servicio de forma directa a mujeres en comunidades, con discapacidad y privadas de libertad.',
        metaAnual: 840,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Luz Gutiérrez — Dirección de Prevención y Salud Integral',
        orden: 1
      },
      {
        id: 'p04-040002',
        codigo: '040002',
        tituloSidebar: '040002-Obstetricia/Eco',
        nombre: '040002 - Consultas Ginecobstetras y Ecos Avanzados',
        descripcionResumida: 'Ecos morfológicos/Doppler, laboratorios y multivitamínicos.',
        descripcionCompleta: 'Efectuar consultas especializadas con ginecobstetras, ecosonogramas avanzados (morfológicos y Doppler), exámenes de laboratorio y dotación de suplementos multivitamínicos para garantizar gestaciones y partos sanos.',
        metaAnual: 840,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Luz Gutiérrez — Dirección de Prevención y Salud Integral',
        orden: 2
      },
      {
        id: 'p04-040003',
        codigo: '040003',
        tituloSidebar: '040003-Anticonceptivos',
        nombre: '040003 - Planificación Familiar y Anticonceptivos',
        descripcionResumida: 'Entrega de anticonceptivos y captación de esterilización.',
        descripcionCompleta: 'Asesorar y entregar métodos anticonceptivos según las necesidades de cada mujer, articulando además la captación para procesos de esterilización quirúrgica voluntaria.',
        metaAnual: 195,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Luz Gutiérrez — Dirección de Prevención y Salud Integral',
        orden: 3
      },
      {
        id: 'p04-040004',
        codigo: '040004',
        tituloSidebar: '040004-Colposcopias/VPH',
        nombre: '040004 - Colposcopias y Tratamiento de VPH',
        descripcionResumida: 'Colposcopias diagnósticas, cauterizaciones y biopsias.',
        descripcionCompleta: 'Realizar colposcopias diagnósticas y procedimientos ambulatorios (cauterizaciones y biopsias dirigidas) para el tratamiento oportuno de lesiones asociadas al Virus del Papiloma Humano.',
        metaAnual: 540,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Luz Gutiérrez — Dirección de Prevención y Salud Integral',
        orden: 4
      },
      {
        id: 'p04-040005',
        codigo: '040005',
        tituloSidebar: '040005-Despistaje Mam.',
        nombre: '040005 - Despistaje Mamario y Densitometrías',
        descripcionResumida: 'Ecos mamarios, mamografías, biopsias y laboratorios.',
        descripcionCompleta: 'Realizar consultas de despistaje mamario con soporte de ecos mamarios, mamografías, densitometrías óseas, biopsias y laboratorios para la detección temprana de patologías complejas.',
        metaAnual: 420,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Luz Gutiérrez — Dirección de Prevención y Salud Integral',
        orden: 5
      },
      {
        id: 'p04-040006',
        codigo: '040006',
        tituloSidebar: '040006-Patologías Quir.',
        nombre: '040006 - Asistencia Sociosanitaria Quirúrgica',
        descripcionResumida: 'Apoyo a patologías ginecológicas quirúrgicas.',
        descripcionCompleta: 'Brindar asistencia sociosanitaria a mujeres en situación de vulnerabilidad que presenten patologías ginecológicas quirúrgicas (prolapsos, miomas o quistes).',
        metaAnual: 240,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Luz Gutiérrez — Dirección de Prevención y Salud Integral',
        orden: 6
      },
      {
        id: 'p04-040007',
        codigo: '040007',
        tituloSidebar: '040007-Control Climaterio',
        nombre: '040007 - Control Integral y Etapa del Climaterio',
        descripcionResumida: 'Control ginecológico, endocrino y nutricional en climaterio.',
        descripcionCompleta: 'Realizar control ginecológico, endocrino y nutricional, perfiles metabólicos y suministro de insumos médicos, acompañados de círculos formativos para promover el bienestar y la plenitud en etapa del climaterio.',
        metaAnual: 300,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Luz Gutiérrez — Dirección de Prevención y Salud Integral',
        orden: 7
      },
      {
        id: 'p04-040008',
        codigo: '040008',
        tituloSidebar: '040008-Ecos Soporte',
        nombre: '040008 - Estudios Ecosonográficos de Soporte Clínico',
        descripcionResumida: 'Ecos de partes blandas, tiroides, renales y abdominales.',
        descripcionCompleta: 'Ejecutar estudios ecosonográficos de soporte clínico (partes blandas, tiroideos, renales y abdominales) para garantizar diagnóstico médico preventivo y oportuno en los territorios.',
        metaAnual: 600,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Luz Gutiérrez — Dirección de Prevención y Salud Integral',
        orden: 8
      },
      {
        id: 'p04-040009',
        codigo: '040009',
        tituloSidebar: '040009-Mes Rosa',
        nombre: '040009 - Jornadas y Tomas Comunitarias Mes Rosa',
        descripcionResumida: 'Acciones masivas y foros de salud mamaria en Mes Rosa.',
        descripcionCompleta: 'Realizar acciones masivas, encuentros formativos, foros especializados y tomas comunitarias en el marco del Mes Rosa, orientadas a la promoción de la salud mamaria.',
        metaAnual: 3,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Jornada',
        responsableUnidad: 'Luz Gutiérrez — Prevención y Salud Integral / Anyela Cortez — Núcleos Territoriales',
        orden: 9
      },
      {
        id: 'p04-040010',
        codigo: '040010',
        tituloSidebar: '040010-Visitas Domicil.',
        nombre: '040010 - Visitas Domiciliarias y Caracterización',
        descripcionResumida: 'Fichas de caracterización de mujeres que solicitan apoyo.',
        descripcionCompleta: 'Ejecutar visitas domiciliarias y fichas de caracterización para evaluar las condiciones de vida de mujeres que solicitan apoyo en salud, asistencia social, asesoría legal o emprendimiento.',
        metaAnual: 200,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Visita',
        responsableUnidad: 'Elsy Oropeza',
        orden: 10
      }
    ]
  },
  {
    id: 'prog-05',
    codigo: 'PROGRAMA 05',
    nombre: 'Ruta de Juana La Avanzadora: Organización, Poder Popular y Soberanía Comunal',
    descripcion: 'Organización feminista, trabajo comunal, gestantes, ajuares, autocuidado y despliegues territoriales. Responsable: Sagrario López — Presidenta (E) de IREMUJER.',
    icono: 'bi-house-heart-fill',
    color: '#06B6D4',
    orden: 5,
    actividades: [
      {
        id: 'p05-050001',
        codigo: '050001',
        tituloSidebar: '050001-Cartografía Fem.',
        nombre: '050001 - Talleres y Cartografía Feminista',
        descripcionResumida: 'Consolidar el tejido organizativo mediante talleres socioeducativos.',
        descripcionCompleta: 'Consolidar el tejido organizativo mediante talleres socioeducativos enmarcados en líneas de acción organizativa del feminismo, a través de la formación y consolidación de la cartografía feminista.',
        metaAnual: 24,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Talleres',
        responsableUnidad: 'Anyela Cortez — Dirección de Núcleos Territoriales',
        orden: 1
      },
      {
        id: 'p05-050002',
        codigo: '050002',
        tituloSidebar: '050002-Nudos Críticos',
        nombre: '050002 - Encuentros de Solución Comunitaria',
        descripcionResumida: 'Espacios colectivos para solucionar nudos críticos comunitarios.',
        descripcionCompleta: 'Impulsar espacios de trabajos colectivos orientados a la solución de nudos críticos comunitarios, bajo los principios de justicia social.',
        metaAnual: 12,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Encuentro',
        responsableUnidad: 'Anyela Cortez — Dirección de Núcleos Territoriales',
        orden: 2
      },
      {
        id: 'p05-050003',
        codigo: '050003',
        tituloSidebar: '050003-Futuras Madres',
        nombre: '050003 - Apoyo Interinstitucional a Futuras Madres',
        descripcionResumida: 'Acompañamiento, resguardo y ejercicios profilácticos.',
        descripcionCompleta: 'Realizar apoyo interinstitucional para la atención de futuras madres y núcleos familiares, brindando acompañamiento, resguardo, atención integral y ejercicios profilácticos de manera concisa y precisa.',
        metaAnual: 60,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Mujer Atendida',
        responsableUnidad: 'Anyela Cortez — Dirección de Núcleos Territoriales',
        orden: 3
      },
      {
        id: 'p05-050004',
        codigo: '050004',
        tituloSidebar: '050004-Captación Gest.',
        nombre: '050004 - Captación y Seguimiento de Gestantes',
        descripcionResumida: 'Control médico oportuno y lactancia materna soberana.',
        descripcionCompleta: 'Desarrollar jornadas de captación, seguimiento sociosanitario y articulación directa con los servicios integrales de salud de IREMUJER y la red pública, garantizando el control médico oportuno, la protección materno-infantil y la lactancia materna soberana.',
        metaAnual: 310,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Gestante Captada',
        responsableUnidad: 'Anyela Cortez — Dirección de Núcleos Territoriales',
        orden: 4
      },
      {
        id: 'p05-050005',
        codigo: '050005',
        tituloSidebar: '050005-Ajuares Infancia',
        nombre: '050005 - Donación de Ajuares e Insumos Infantiles',
        descripcionResumida: 'Otorgar ajuares e insumos de primera infancia a madres vulnerables.',
        descripcionCompleta: 'Otorgar ajuares e insumos de primera infancia a madres en situación de vulnerabilidad durante el alumbramiento.',
        metaAnual: 150,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Donación',
        responsableUnidad: 'Anyela Cortez — Dirección de Núcleos Territoriales',
        orden: 5
      },
      {
        id: 'p05-050006',
        codigo: '050006',
        tituloSidebar: '050006-Bienestar Clim.',
        nombre: '050006 - Bienestar Integral y Autocuidado',
        descripcionResumida: 'Espacios de bienestar integral y salud holística en climaterio.',
        descripcionCompleta: 'Brindar espacios de bienestar integral, autocuidado y salud holística para acompañar a las mujeres con dignidad en etapa del climaterio.',
        metaAnual: 300,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Encuentro',
        responsableUnidad: 'Anyela Cortez — Dirección de Núcleos Territoriales',
        orden: 6
      },
      {
        id: 'p05-050007',
        codigo: '050007',
        tituloSidebar: '050007-Tomas de Calle',
        nombre: '050007 - Tomas de Calle, Punto Rosa y Punto Violeta',
        descripcionResumida: 'Despliegues informativos en fechas emblemáticas.',
        descripcionCompleta: 'Realizar tomas de calle, despliegues de punto rosa y punto violeta con material informativo y orientación especializada según sea el caso, abarcando las fechas emblemáticas.',
        metaAnual: 5,
        requiereSoporteFisico: true,
        unidadMedidaTexto: 'Jornada',
        responsableUnidad: 'Anyela Cortez — Dirección de Núcleos Territoriales',
        orden: 7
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
    actividadId: 'p01-010007',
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
    actividadId: 'p02-020002',
    fecha: '2026-11-20',
    municipioId: 'mun-iribarren',
    parroquiaId: 'parr-ana-soto',
    comunaNombre: 'Comuna Batalla de los Horcones',
    direccionLugar: 'Casa Comunal del Oeste, Sector El Garabatal',
    responsables: ['Lcda. María Mendoza'],
    descripcion: 'Atención legal y psicológica a mujeres en asamblea popular.',
    detalles: { observacion: 'Atención legal y psicológica a mujeres en asamblea popular.' },
    totalBeneficiarios: 65,
    estado: 'ENTREGADO',
    soporteFisicoFecha: '2026-11-21',
    recibidoPorEmail: 'admin@iremujer.gob.ve',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-003',
    actividadId: 'p02-020003',
    fecha: '2026-11-21',
    municipioId: 'mun-iribarren',
    parroquiaId: 'parr-concepcion',
    comunaNombre: 'Comuna Obelisco Heroico',
    direccionLugar: 'Base de Misiones El Obelisco, Salón de Usos Múltiples',
    responsables: ['Lcda. María Mendoza', 'Abg. Yulisbeth Pérez'],
    descripcion: 'Jornada socioeducativa sobre derechos de las mujeres y ABC de la denuncia.',
    detalles: { observacion: 'Jornada socioeducativa sobre derechos de las mujeres y ABC de la denuncia.' },
    totalBeneficiarios: 28,
    estado: 'PENDIENTE',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-004',
    actividadId: 'p03-030003',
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
    actividadId: 'p04-040001',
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
    actividadId: 'p02-020007',
    fecha: '2026-11-18',
    municipioId: 'mun-palavecino',
    parroquiaId: 'parr-jose-g-bastidas',
    comunaNombre: 'Comuna El Recreo',
    direccionLugar: 'Ambulatorio Urbano Don Felipe Ponte, Cabudare Centro',
    responsables: ['Lcda. María Mendoza'],
    descripcion: 'Círculo de apoyo emocional para pacientes en remisión y tratamiento.',
    detalles: { observacion: 'Círculo de apoyo emocional para pacientes en remisión y tratamiento.' },
    totalBeneficiarios: 19,
    estado: 'PENDIENTE',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  },
  {
    codigoReporte: 'REP-2026-007',
    actividadId: 'p05-050004',
    fecha: '2026-11-21',
    municipioId: 'mun-moran',
    parroquiaId: 'parr-bolivar-moran',
    comunaNombre: 'Comuna Ciudad Madre',
    direccionLugar: 'Casa de Paso Maternal Iremujer, Calle Principal El Tocuyo',
    responsables: ['Lcda. María Mendoza'],
    descripcion: 'Captación de gestante foránea para estadía segura previa al parto.',
    detalles: { observacion: 'Captación de gestante foránea para estadía segura previa al parto.' },
    totalBeneficiarios: 12,
    estado: 'ENTREGADO',
    soporteFisicoFecha: '2026-11-22',
    recibidoPorEmail: 'admin@iremujer.gob.ve',
    creadoPorEmail: 'trabajador@iremujer.gob.ve'
  }
];
