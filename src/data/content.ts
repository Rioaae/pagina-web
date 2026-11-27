import { AAE_MEDIA, type MediaAsset } from '../config/media';

export const WHATSAPP_NUMBER_E164 = '593962739768';
export const WHATSAPP_DISPLAY = '+593 962 739 768';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER_E164}`;

export function createDirectWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const INSTITUTIONAL_INFO = {
  brand: 'ALL AMERICAN ENGLISH',
  tagline: 'The Best Beginning',
  since: 'Desde 2019',
  ages: 'Desde los 5 años en adelante',
  headquarters: {
    city: 'Sede Riobamba',
    address: 'Agustín Cascante, entre Av. Canónigo Ramos y Alfredo Gallegos (Sector Los Álamos).',
  },
  branches: ['Ambato', 'Pelileo'],
  socials: [
    { label: 'Instagram', handle: '@aae.riobamba', href: 'https://www.instagram.com/aae.riobamba/' },
    { label: 'Facebook', handle: '@aae.riobamba', href: 'https://www.facebook.com/aae.riobamba' },
    { label: 'TikTok', handle: '@aaeriobamba', href: 'https://www.tiktok.com/@aaeriobamba' },
  ],
} as const;

export interface CampusLocation {
  id: 'riobamba' | 'ambato' | 'pelileo';
  name: string;
  city: string;
  province: string;
  roleLabel: string;
  addressNote: string;
  primaryQuery: string;
  fallbackQuery: string;
  whatsappMessage: string;
}

export const CAMPUS_LOCATIONS: CampusLocation[] = [
  {
    id: 'riobamba',
    name: 'Sede Riobamba',
    city: 'Riobamba',
    province: 'Chimborazo',
    roleLabel: 'Sede principal',
    addressNote:
      'Agustín Cascante, entre Av. Canónigo Ramos y Alfredo Gallegos (Sector Los Álamos).',
    primaryQuery: 'All American English Riobamba, Ecuador',
    fallbackQuery: 'Agustín Cascante y Avenida Canónigo Ramos, Riobamba, Ecuador',
    whatsappMessage:
      'Hola, quiero información y ubicación exacta de la Sede Riobamba de All American English.',
  },
  {
    id: 'ambato',
    name: 'Sede Ambato',
    city: 'Ambato',
    province: 'Tungurahua',
    roleLabel: 'Sede Tungurahua',
    addressNote: 'Calle Miraflores, intersección Olmedo.',
    primaryQuery: 'Calle Miraflores y Olmedo, Ambato, Ecuador',
    fallbackQuery: 'Avenida Miraflores y Olmedo, Ambato, Tungurahua, Ecuador',
    whatsappMessage:
      'Hola, quiero información y ubicación exacta de la Sede Ambato de All American English.',
  },
  {
    id: 'pelileo',
    name: 'Sede Pelileo',
    city: 'Pelileo',
    province: 'Tungurahua',
    roleLabel: 'Sede Tungurahua',
    addressNote: 'Pelileo, Tungurahua.',
    primaryQuery: 'Pelileo, Tungurahua, Ecuador',
    fallbackQuery: 'Pelileo, Ecuador',
    whatsappMessage:
      'Hola, quiero información y ubicación exacta de la Sede Pelileo de All American English.',
  },
];

export interface StoryBeat {
  id: string;
  indexLabel: string;
  kicker: string;
  headline: string;
  headlineLead: string;
  headlineAccent: string;
  description: string;
  media: MediaAsset;
  transitionType: 'zoom' | 'iris' | 'pan' | 'reveal';
  accentTone: string;
}

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 'beat-1',
    indexLabel: '01',
    kicker: 'Más allá de la memoria',
    headline: 'No aprendas solo palabras.',
    headlineLead: 'No aprendas solo ',
    headlineAccent: 'palabras.',
    description:
      'El idioma cobra sentido cuando deja de memorizarse y se vuelve pensamiento vivo.',
    media: AAE_MEDIA.storyConversation,
    transitionType: 'zoom',
    accentTone: 'rgba(17, 30, 76, 0.72)',
  },
  {
    id: 'beat-2',
    indexLabel: '02',
    kicker: 'Conversación real',
    headline: 'Aprende a comunicarte.',
    headlineLead: 'Aprende a ',
    headlineAccent: 'comunicarte.',
    description:
      'Escucha con naturalidad y responde con seguridad en viajes y diálogos cotidianos.',
    media: AAE_MEDIA.storyTravel,
    transitionType: 'iris',
    accentTone: 'rgba(10, 10, 10, 0.68)',
  },
  {
    id: 'beat-3',
    indexLabel: '03',
    kicker: 'Proyección global',
    headline: 'Conecta con nuevas oportunidades.',
    headlineLead: 'Conecta con nuevas ',
    headlineAccent: 'oportunidades.',
    description:
      'Universidades, proyectos internacionales y retos laborales exigen una voz clara.',
    media: AAE_MEDIA.storyOpportunities,
    transitionType: 'pan',
    accentTone: 'rgba(17, 30, 76, 0.76)',
  },
  {
    id: 'beat-4',
    indexLabel: '04',
    kicker: 'Tu propio recorrido',
    headline: 'Construye tu propio camino.',
    headlineLead: 'Construye tu propio ',
    headlineAccent: 'camino.',
    description:
      'Avanza con una ruta clara diseñada para llevar tus metas mucho más lejos.',
    media: AAE_MEDIA.storyFuturePath,
    transitionType: 'reveal',
    accentTone: 'rgba(10, 10, 10, 0.72)',
  },
];

export interface ExperienceStage {
  id: string;
  step: string;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  screenTitle: string;
  screenSubtitle: string;
  screenMetricLabel: string;
  screenMetricValue: string;
  screenModules: { label: string; detail: string; status: string }[];
}

export const LEARNING_EXPERIENCE_STAGES: ExperienceStage[] = [
  {
    id: 'exp-guided',
    step: '01',
    kicker: 'Acompañamiento académico',
    title: 'Clases guiadas con tutores en vivo.',
    description:
      'Docentes especializados guían cada sesión con corrección fonética y participación activa.',
    highlights: ['Tutores en vivo', 'Corrección fonética'],
    screenTitle: 'Sesión Guiada en Vivo',
    screenSubtitle: 'Práctica oral y fonética',
    screenMetricLabel: 'Ritmo sugerido',
    screenMetricValue: '4 sesiones / semana',
    screenModules: [
      { label: 'Speaking Lab', detail: 'Interacción guiada con docente especialista', status: 'En curso' },
      { label: 'Phonetic Coaching', detail: 'Entonación y ritmo natural', status: 'Activo' },
      { label: 'Evaluación diagnóstica', detail: 'Ubicación según tu nivel actual', status: 'Incluida' },
    ],
  },
  {
    id: 'exp-resources',
    step: '02',
    kicker: 'Recursos propios',
    title: 'Libros propios y presentaciones con IA.',
    description:
      'Material editorial de autoría propia combinado con dinámicas visuales diseñadas para comprender más rápido.',
    highlights: ['Libros AAE', 'Presentaciones con IA'],
    screenTitle: 'Ecosistema Didáctico AAE',
    screenSubtitle: 'Material estructurado por nivel',
    screenMetricLabel: 'Cobertura editorial',
    screenMetricValue: 'A1 — C2',
    screenModules: [
      { label: 'AAE English Books', detail: 'Lectura, escritura y gramática aplicada', status: 'A1–C2' },
      { label: 'Presentaciones con IA', detail: 'Dinámicas visuales en clase', status: 'Interactivo' },
      { label: 'Práctica contextual', detail: 'Vocabulario en escenarios reales', status: 'Diario' },
    ],
  },
  {
    id: 'exp-platform',
    step: '03',
    kicker: 'Aprendizaje progresivo',
    title: 'Plataforma propia para reforzar tu avance.',
    description:
      'Refuerza cada unidad con tareas interactivas y simulacros en línea desde cualquier dispositivo.',
    highlights: ['Plataforma propia 24/7', 'Simulacros en línea'],
    screenTitle: 'Plataforma Propia AAE',
    screenSubtitle: 'Refuerzo autónomo y simulacros',
    screenMetricLabel: 'Habilidades activas',
    screenMetricValue: '6 competencias',
    screenModules: [
      { label: 'Simulacros de examen', detail: 'Práctica en formatos internacionales', status: 'Disponible' },
      { label: 'Misiones semanales', detail: 'Consolidación fuera de clase', status: 'Progresivo' },
      { label: 'Ruta por objetivos', detail: 'Adaptada a tu ritmo y metas', status: 'Personalizado' },
    ],
  },
];

export interface TripleAPhase {
  id: 'aprende-1' | 'aprende-2' | 'aprende-3';
  index: string;
  word: string;
  subtitle: string;
  description: string;
  featuredSkills: string[];
  accentBg: string;
}

export const TRIPLE_A_PHASES: TripleAPhase[] = [
  {
    id: 'aprende-1',
    index: '01',
    word: 'APRENDE.',
    subtitle: 'Escucha, conversa y afina tu pronunciación en vivo.',
    description:
      'Debates guiados y práctica auditiva activa para ganar soltura y seguridad desde el inicio.',
    featuredSkills: ['Listening', 'Speaking'],
    accentBg: 'from-[#0A0A0A] via-[#0E1736] to-[#0A0A0A]',
  },
  {
    id: 'aprende-2',
    index: '02',
    word: 'APRENDE.',
    subtitle: 'Lee con criterio y escribe con claridad.',
    description:
      'Ejercitación constante de comprensión lectora y redacción estructurada para fijar cada nivel.',
    featuredSkills: ['Reading', 'Writing'],
    accentBg: 'from-[#09112D] via-[#111E4C] to-[#0A0A0A]',
  },
  {
    id: 'aprende-3',
    index: '03',
    word: 'O APRENDE.',
    subtitle: 'Domina el idioma hasta pensarlo con naturalidad.',
    description:
      'Vocabulario vivo y gramática aplicada integrados hasta que expresarte en inglés fluya sin esfuerzo.',
    featuredSkills: ['Vocabulary', 'Grammar', 'Speaking'],
    accentBg: 'from-[#0A0A0A] via-[#1C1018] to-[#09112D]',
  },
];

export interface LanguageSkill {
  id: string;
  name: string;
  spanishLabel: string;
  phase: 'aprende-1' | 'aprende-2' | 'aprende-3';
  summary: string;
  practiceExample: string;
}

export const LANGUAGE_SKILLS: LanguageSkill[] = [
  {
    id: 'listening',
    name: 'Listening',
    spanishLabel: 'Comprensión auditiva',
    phase: 'aprende-1',
    summary: 'Entrena el oído con acentos reales, entrevistas y diálogos dinámicos.',
    practiceExample: 'Audios auténticos y análisis en clase.',
  },
  {
    id: 'speaking',
    name: 'Speaking',
    spanishLabel: 'Expresión oral',
    phase: 'aprende-1',
    summary: 'Conversación activa y corrección fonética para hablar con soltura.',
    practiceExample: 'Debates guiados y simulaciones reales.',
  },
  {
    id: 'reading',
    name: 'Reading',
    spanishLabel: 'Comprensión lectora',
    phase: 'aprende-2',
    summary: 'Lectura estratégica de artículos, casos cotidianos y textos académicos.',
    practiceExample: 'Textos graduados por nivel.',
  },
  {
    id: 'writing',
    name: 'Writing',
    spanishLabel: 'Producción escrita',
    phase: 'aprende-2',
    summary: 'Redacción clara desde mensajes cotidianos hasta ensayos y correos formales.',
    practiceExample: 'Talleres con retroalimentación directa.',
  },
  {
    id: 'vocabulary',
    name: 'Vocabulary',
    spanishLabel: 'Léxico en contexto',
    phase: 'aprende-3',
    summary: 'Expresiones naturales ligadas a conversaciones diarias y profesionales.',
    practiceExample: 'Uso inmediato en dinámicas temáticas.',
  },
  {
    id: 'grammar',
    name: 'Grammar',
    spanishLabel: 'Gramática aplicada',
    phase: 'aprende-3',
    summary: 'Estructuras claras aprendidas en uso real, sin memorización mecánica.',
    practiceExample: 'Aplicación directa al hablar y escribir.',
  },
];

export interface LearningClub {
  id: string;
  title: string;
  category: string;
  headline: string;
  description: string;
  focus: string;
  media: MediaAsset;
}

export const LEARNING_CLUBS: LearningClub[] = [
  {
    id: 'singing-club',
    title: 'Singing Club',
    category: 'Música y fonética',
    headline: 'Entrena ritmo, oído y pronunciación a través de la música.',
    description: 'Canciones contemporáneas y clásicas para afinar entonación y soltura.',
    focus: 'Pronunciación · Ritmo · Listening',
    media: AAE_MEDIA.clubSinging,
  },
  {
    id: 'cooking-club',
    title: 'Cooking Club',
    category: 'Cultura y acción',
    headline: 'Crea recetas y sigue instrucciones completamente en inglés.',
    description: 'Ingredientes, verbos de acción y trabajo colaborativo en la cocina.',
    focus: 'Vocabulario práctico · Interacción',
    media: AAE_MEDIA.clubCooking,
  },
  {
    id: 'art-club',
    title: 'Art Club',
    category: 'Art Attack · Creatividad',
    headline: 'Expresa ideas, describe procesos y crea en inglés.',
    description: 'Talleres creativos donde cada proyecto impulsa conversaciones reales.',
    focus: 'Descripción · Expresión libre',
    media: AAE_MEDIA.clubArt,
  },
  {
    id: 'sports-club',
    title: 'Sports Club',
    category: 'Energía y equipo',
    headline: 'Comunica estrategias y coopera en movimiento.',
    description: 'Retos deportivos para activar respuestas rápidas en equipo.',
    focus: 'Agilidad · Trabajo en equipo',
    media: AAE_MEDIA.clubSports,
  },
  {
    id: 'conversation-club',
    title: 'Conversation Club',
    category: 'Diálogo abierto',
    headline: 'Debate temas actuales y fortalece tu fluidez espontánea.',
    description: 'Espacios moderados para argumentar y escuchar distintos puntos de vista.',
    focus: 'Fluidez · Argumentación',
    media: AAE_MEDIA.clubConversation,
  },
  {
    id: 'activities-challenges',
    title: 'Activities & Challenges',
    category: 'Spelling y retos',
    headline: 'Supera desafíos de Spelling y misiones culturales semanales.',
    description: 'Retos de precisión y dinámicas temáticas fuera del aula.',
    focus: 'Spelling · Inmersión cultural',
    media: AAE_MEDIA.clubChallenges,
  },
];

export interface LifeStage {
  id: 'kids' | 'teens' | 'adults' | 'exam-preparation';
  kicker: string;
  title: string;
  description: string;
  defaultGoal: string;
  media: MediaAsset;
}

export const LIFE_STAGES: LifeStage[] = [
  {
    id: 'kids',
    kicker: 'Desde los 5 años',
    title: 'Kids',
    description: 'Aprender explorando, jugando y participando.',
    defaultGoal: 'Hablar inglés con confianza',
    media: AAE_MEDIA.stageKids,
  },
  {
    id: 'teens',
    kicker: 'Adolescencia',
    title: 'Teens',
    description: 'Confianza para expresarse y ampliar horizontes.',
    defaultGoal: 'Prepararme para estudios',
    media: AAE_MEDIA.storyConversation,
  },
  {
    id: 'adults',
    kicker: 'Formación continua',
    title: 'Adults',
    description: 'Inglés para metas personales, académicas y laborales.',
    defaultGoal: 'Mejorar mis oportunidades laborales',
    media: AAE_MEDIA.storyOpportunities,
  },
  {
    id: 'exam-preparation',
    kicker: 'Proyección internacional',
    title: 'Exam preparation',
    description: 'Entrenamiento enfocado en certificaciones internacionales.',
    defaultGoal: 'Obtener una certificación internacional',
    media: AAE_MEDIA.stageExamPrep,
  },
];

export interface CefrLevel {
  code: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  name: string;
  stage: string;
  headline: string;
  description: string;
  capabilities: string[];
  realWorldContext: string;
  spectrum: {
    comprehension: number;
    expression: number;
    interaction: number;
  };
}

export const CEFR_LEVELS: CefrLevel[] = [
  {
    code: 'A1',
    name: 'Beginner',
    stage: 'Usuario básico · Inicio',
    headline: 'Tus primeras conversaciones reales.',
    description:
      'Construye vocabulario esencial para presentarte, preguntar y comprender expresiones cotidianas.',
    capabilities: [
      'Presentarte e intercambiar datos básicos.',
      'Comprender frases claras del día a día.',
      'Interactuar en viajes y bienvenidas sencillas.',
    ],
    realWorldContext: 'Punto de partida sólido con evaluación de progreso continua.',
    spectrum: { comprehension: 22, expression: 18, interaction: 20 },
  },
  {
    code: 'A2',
    name: 'Elementary',
    stage: 'Usuario básico · Plataforma',
    headline: 'Comunícate en rutinas habituales.',
    description:
      'Describe tu entorno cercano y sostén conversaciones prácticas en situaciones frecuentes.',
    capabilities: [
      'Hablar sobre rutinas, entorno y planes cercanos.',
      'Desenvolverte en compras, direcciones y traslados.',
      'Comprender mensajes breves y avisos cotidianos.',
    ],
    realWorldContext: 'Base práctica para consolidar confianza conversacional.',
    spectrum: { comprehension: 38, expression: 34, interaction: 36 },
  },
  {
    code: 'B1',
    name: 'Intermediate',
    stage: 'Usuario independiente · Umbral',
    headline: 'Autonomía en viajes, estudios y trabajo.',
    description:
      'Narra experiencias, afronta situaciones imprevistas y explica tus ideas con claridad.',
    capabilities: [
      'Conversar sobre estudio, trabajo y temas de interés.',
      'Argumentar planes y opiniones de forma coherente.',
      'Desenvolverte con independencia en viajes internacionales.',
    ],
    realWorldContext: 'Puerta de entrada a intercambios y proyectos internacionales.',
    spectrum: { comprehension: 56, expression: 52, interaction: 55 },
  },
  {
    code: 'B2',
    name: 'Upper Intermediate',
    stage: 'Usuario independiente · Avanzado',
    headline: 'Fluidez y argumentación profesional.',
    description:
      'Debate con naturalidad, defiende posturas complejas y comprende textos técnicos.',
    capabilities: [
      'Debatir con espontaneidad frente a hablantes fluidos.',
      'Redactar textos detallados en contextos académicos o laborales.',
      'Comprender ideas clave en charlas y documentos especializados.',
    ],
    realWorldContext: 'Estándar clave para admisiones universitarias y crecimiento laboral.',
    spectrum: { comprehension: 74, expression: 72, interaction: 75 },
  },
  {
    code: 'C1',
    name: 'Advanced',
    stage: 'Usuario competente · Dominio operativo',
    headline: 'Dominio profesional de alta complejidad.',
    description:
      'Capta matices implícitos y comunícate con eficacia en investigación, posgrados y liderazgo.',
    capabilities: [
      'Expresarte con fluidez en entornos ejecutivos y académicos.',
      'Analizar textos extensos reconociendo matices sutiles.',
      'Estructurar discursos complejos con precisión y cohesión.',
    ],
    realWorldContext: 'Proyección global para becas, maestrías y liderazgo internacional.',
    spectrum: { comprehension: 90, expression: 88, interaction: 90 },
  },
  {
    code: 'C2',
    name: 'Proficiency',
    stage: 'Usuario competente · Maestría',
    headline: 'Precisión y naturalidad superior.',
    description:
      'Comprende prácticamente cualquier fuente y comunica ideas complejas con rigor y sutileza.',
    capabilities: [
      'Sintetizar información de múltiples fuentes con coherencia.',
      'Matizar significados complejos con precisión estilística.',
      'Comunicar con naturalidad en los estándares más exigentes.',
    ],
    realWorldContext: 'Máxima competencia comunicativa en escenarios globales.',
    spectrum: { comprehension: 100, expression: 98, interaction: 100 },
  },
];

export interface CertificateHotspot {
  id: string;
  label: string;
  title: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

export interface CertificationItem {
  id: 'cambridge' | 'toefl' | 'ielts';
  name: string;
  fullTitle: string;
  issuingBody: string;
  cefrRange: string;
  scaleLabel: string;
  scaleValue: string;
  validityNote: string;
  focusAreas: string[];
  projection: string;
  aaePreparation: string;
  certificateMedia: MediaAsset;
  sampleScoreDisplay: string;
  hotspots: CertificateHotspot[];
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cambridge',
    name: 'Cambridge English',
    fullTitle: 'Cambridge English Qualifications',
    issuingBody: 'Cambridge University Press & Assessment',
    cefrRange: 'A2 Key · B1 Preliminary · B2 First · C1 Advanced',
    scaleLabel: 'Escala Cambridge',
    scaleValue: '120 – 210',
    validityNote: 'Reconocido globalmente por universidades e instituciones.',
    focusAreas: ['Reading & Use of English', 'Writing', 'Listening', 'Speaking'],
    projection:
      'Acredita tu dominio real del inglés ante colegios, universidades y empresas a nivel global.',
    aaePreparation:
      'Práctica de Use of English, simulacros guiados y corrección de Speaking.',
    certificateMedia: AAE_MEDIA.certCambridge,
    sampleScoreDisplay: '168 · B2 First',
    hotspots: [
      {
        id: 'cam-level',
        label: 'Nivel MCER',
        title: 'Calificación vinculada al MCER',
        detail:
          'Certifica con precisión el nivel internacional alcanzado desde A2 Key hasta C1 Advanced.',
        xPercent: 68,
        yPercent: 25,
      },
      {
        id: 'cam-skills',
        label: '5 Destrezas',
        title: 'Desglose por habilidad',
        detail:
          'Reporta resultados individuales en Reading, Use of English, Writing, Listening y Speaking.',
        xPercent: 33,
        yPercent: 58,
      },
      {
        id: 'cam-seal',
        label: 'Preparación AAE',
        title: 'Simulacros guiados por tutores',
        detail:
          'Entrenas con formatos tipo examen y retroalimentación fonética antes de rendir la prueba.',
        xPercent: 65,
        yPercent: 78,
      },
    ],
  },
  {
    id: 'toefl',
    name: 'TOEFL iBT',
    fullTitle: 'Test of English as a Foreign Language',
    issuingBody: 'ETS · Educational Testing Service',
    cefrRange: 'B1 · B2 · C1 (Enfoque universitario)',
    scaleLabel: 'Escala TOEFL iBT',
    scaleValue: '0 – 120',
    validityNote: 'Solicitado por universidades en Norteamérica, Europa y posgrados.',
    focusAreas: ['Reading', 'Listening', 'Speaking', 'Writing'],
    projection:
      'Referente universitario en Norteamérica y Europa para evaluar comprensión y argumentación académica.',
    aaePreparation:
      'Manejo de tiempos, tareas integradas de escucha y redacción, y simulacros cronometrados.',
    certificateMedia: AAE_MEDIA.certToefl,
    sampleScoreDisplay: '104 / 120',
    hotspots: [
      {
        id: 'toefl-total',
        label: 'Puntaje 0–120',
        title: 'Cuatro secciones de 30 puntos',
        detail:
          'El puntaje total combina Reading, Listening, Speaking y Writing sobre 120 puntos.',
        xPercent: 80,
        yPercent: 28,
      },
      {
        id: 'toefl-bars',
        label: '4 Competencias',
        title: 'Tareas académicas integradas',
        detail:
          'Evalúa tu capacidad para sintetizar lecturas y audios universitarios con precisión.',
        xPercent: 72,
        yPercent: 57,
      },
      {
        id: 'toefl-prep',
        label: 'Preparación AAE',
        title: 'Estrategia bajo tiempos reales',
        detail:
          'Practicamos estructura de respuesta y fluidez bajo cronómetro con guía docente.',
        xPercent: 30,
        yPercent: 80,
      },
    ],
  },
  {
    id: 'ielts',
    name: 'IELTS',
    fullTitle: 'International English Language Testing System',
    issuingBody: 'British Council · IDP · Cambridge',
    cefrRange: 'Band 4.0 a Band 9.0 (B1 a C2)',
    scaleLabel: 'Sistema de Bandas',
    scaleValue: '1.0 – 9.0',
    validityNote: 'Aceptado por universidades, organismos migratorios y empleadores.',
    focusAreas: ['Listening', 'Reading', 'Writing', 'Speaking'],
    projection:
      'Aceptado globalmente en educación superior (Academic) y movilidad laboral o migratoria (General Training).',
    aaePreparation:
      'Ensayos estructurados, escucha multi-acento y simulaciones de entrevista oral uno a uno.',
    certificateMedia: AAE_MEDIA.certIelts,
    sampleScoreDisplay: 'Band 7.5',
    hotspots: [
      {
        id: 'ielts-skills',
        label: '4 Habilidades',
        title: 'Evaluación en bandas de 0.5',
        detail:
          'Cada destreza recibe su propia banda de 1.0 a 9.0 para un perfil lingüístico exacto.',
        xPercent: 31,
        yPercent: 45,
      },
      {
        id: 'ielts-band',
        label: 'Overall Band',
        title: 'Promedio global reconocido',
        detail:
          'Resume tu desempeño general tanto en modalidad Academic como General Training.',
        xPercent: 72,
        yPercent: 56,
      },
      {
        id: 'ielts-val',
        label: 'Preparación AAE',
        title: 'Entrevista oral y escritura',
        detail:
          'Fortalecemos cohesión escrita y naturalidad en entrevista presencial uno a uno.',
        xPercent: 62,
        yPercent: 80,
      },
    ],
  },
];

export const LEAD_GOALS = [
  'Hablar inglés con confianza',
  'Mejorar mis oportunidades laborales',
  'Prepararme para estudios',
  'Viajar y conocer el mundo',
  'Obtener una certificación internacional',
  'Aprender por crecimiento personal',
] as const;

export const AGE_RANGES = [
  '5 – 11 años (Formación temprana)',
  '12 – 17 años (Jóvenes / Teens)',
  '18 – 25 años (Universitarios)',
  '26 – 40 años (Profesionales)',
  '41+ años (Adultos)',
] as const;

export const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'metodologia', label: 'Metodología' },
  { id: 'niveles', label: 'Niveles' },
  { id: 'clubs', label: 'Learning Clubs' },
  { id: 'contacto', label: 'Contacto' },
] as const;
