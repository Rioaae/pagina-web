/**
 * Centralized Media Manifest for All American English.
 *
 * Replace any `imageSrc` or add an optional `videoSrc` (MP4/WebM loop, muted)
 * right here to swap photography or video assets across the entire website
 * without modifying component code or page architecture.
 */

export interface MediaAsset {
  id: string;
  imageSrc: string;
  /** Optional muted loop video URL (e.g. "/assets/videos/hero.mp4"). Falls back to imageSrc when omitted. */
  videoSrc?: string;
  alt: string;
  objectPosition?: string;
  fallbackGradient: string;
}

export const AAE_MEDIA = {
  heroMain: {
    id: 'hero-main',
    imageSrc: '/src/assets/images/hero_global_students_1795749600150.jpg',
    alt: 'Jóvenes internacionales conversando con confianza en una terraza universitaria moderna al atardecer',
    objectPosition: 'center 35%',
    fallbackGradient: 'from-[#09112D] via-[#111E4C] to-[#0A0A0A]',
  },
  storyConversation: {
    id: 'story-conversation',
    imageSrc: '/src/assets/images/club_conversation_campus_1795749602617.jpg',
    alt: 'Estudiantes manteniendo una conversación real y espontánea en un campus universitario',
    objectPosition: 'center 40%',
    fallbackGradient: 'from-[#0A0A0A] via-[#111E4C] to-[#1A2B5E]',
  },
  storyTravel: {
    id: 'story-travel',
    imageSrc: '/src/assets/images/story_travel_connect_1795749600641.jpg',
    alt: 'Personas comunicándose con naturalidad en una terminal internacional durante un viaje',
    objectPosition: 'center 35%',
    fallbackGradient: 'from-[#111E4C] via-[#192A56] to-[#0A0A0A]',
  },
  storyOpportunities: {
    id: 'story-opportunities',
    imageSrc: '/src/assets/images/story_career_future_1795749601601.jpg',
    alt: 'Profesionales jóvenes colaborando en inglés en un estudio internacional contemporáneo',
    objectPosition: 'center 35%',
    fallbackGradient: 'from-[#0D1635] via-[#111E4C] to-[#0A0A0A]',
  },
  storyFuturePath: {
    id: 'story-future-path',
    imageSrc: '/src/assets/images/hero_global_students_1795749600150.jpg',
    alt: 'Estudiantes construyendo su propio futuro global con el dominio del inglés',
    objectPosition: '65% 30%',
    fallbackGradient: 'from-[#0A0A0A] via-[#111E4C] to-[#2A0E15]',
  },
  clubSinging: {
    id: 'club-singing',
    imageSrc: '/src/assets/images/club_singing_art_1795749602216.jpg',
    alt: 'Participantes de Singing Club practicando entonación y pronunciación con música en vivo',
    objectPosition: 'center 35%',
    fallbackGradient: 'from-[#111E4C] via-[#2B1726] to-[#0A0A0A]',
  },
  clubCooking: {
    id: 'club-cooking',
    imageSrc: '/src/assets/images/club_cooking_culture_1795749602315.jpg',
    alt: 'Estudiantes en Cooking Club preparando recetas internacionales mientras conversan en inglés',
    objectPosition: 'center 35%',
    fallbackGradient: 'from-[#1E2438] via-[#111E4C] to-[#0A0A0A]',
  },
  clubArt: {
    id: 'club-art',
    imageSrc: '/src/assets/images/club_singing_art_1795749602216.jpg',
    alt: 'Estudiantes en Art Club expresando creatividad y describiendo procesos en inglés',
    objectPosition: '80% 30%',
    fallbackGradient: 'from-[#141E42] via-[#1F2D5C] to-[#0A0A0A]',
  },
  clubSports: {
    id: 'club-sports',
    imageSrc: '/src/assets/images/club_conversation_campus_1795749602617.jpg',
    alt: 'Estudiantes participando en actividades dinámicas al aire libre en Sports Club',
    objectPosition: '25% 45%',
    fallbackGradient: 'from-[#0E193D] via-[#111E4C] to-[#0A0A0A]',
  },
  clubConversation: {
    id: 'club-conversation',
    imageSrc: '/src/assets/images/story_career_future_1795749601601.jpg',
    alt: 'Sesión activa de Conversation Club sobre temas culturales, académicos y cotidianos',
    objectPosition: 'center 35%',
    fallbackGradient: 'from-[#111E4C] via-[#1A2959] to-[#0A0A0A]',
  },
  clubChallenges: {
    id: 'club-challenges',
    imageSrc: '/src/assets/images/story_travel_connect_1795749600641.jpg',
    alt: 'Estudiantes resolviendo retos prácticos y dinámicas de Spelling y cultura en inglés',
    objectPosition: '60% 40%',
    fallbackGradient: 'from-[#22101A] via-[#111E4C] to-[#0A0A0A]',
  },
  closingCinema: {
    id: 'closing-cinema',
    imageSrc: '/src/assets/images/story_travel_connect_1795749600641.jpg',
    alt: 'Jóvenes preparados para expresarse en un mundo sin fronteras',
    objectPosition: 'center 30%',
    fallbackGradient: 'from-[#0A0A0A] via-[#111E4C] to-[#0A0A0A]',
  },
  /** Sample certificate specimens — replace these paths with your own official samples anytime */
  certCambridge: {
    id: 'cert-cambridge',
    imageSrc: '/src/assets/images/cert_cambridge_sample_1795751376483.jpg',
    alt: 'Certificado de muestra ilustrativa Cambridge English B2 First con desglose de competencias y sello oficial',
    objectPosition: 'center center',
    fallbackGradient: 'from-[#161922] via-[#1E2433] to-[#0F1218]',
  },
  certToefl: {
    id: 'cert-toefl',
    imageSrc: '/src/assets/images/cert_toefl_sample_1795751376962.jpg',
    alt: 'Reporte de muestra ilustrativa TOEFL iBT con puntaje global y barras de habilidades académicas',
    objectPosition: 'center top',
    fallbackGradient: 'from-[#151A24] via-[#1D273B] to-[#0E121A]',
  },
  certIelts: {
    id: 'cert-ielts',
    imageSrc: '/src/assets/images/cert_ielts_sample_1795751378383.jpg',
    alt: 'Certificado de muestra ilustrativa IELTS Test Report Form con Overall Band Score y evaluación de cuatro habilidades',
    objectPosition: 'center center',
    fallbackGradient: 'from-[#171A21] via-[#222733] to-[#0F1117]',
  },
  stageKids: {
    id: 'stage-kids',
    imageSrc: '/src/assets/images/stage_kids_learning_1795756319026.jpg',
    alt: 'Niños desde los 5 años aprendiendo inglés con libros ilustrados y actividades dinámicas en un aula luminosa',
    objectPosition: 'center 35%',
    fallbackGradient: 'from-[#1B2A4A] via-[#111E4C] to-[#0A0A0A]',
  },
  stageExamPrep: {
    id: 'stage-exam-prep',
    imageSrc: '/src/assets/images/stage_exam_prep_1795756319639.jpg',
    alt: 'Estudiante preparándose con libros y recursos digitales para certificaciones internacionales Cambridge, TOEFL e IELTS',
    objectPosition: 'center 28%',
    fallbackGradient: 'from-[#141D38] via-[#111E4C] to-[#0A0A0A]',
  },
  /** Video testimonial posters — add `videoSrc: '/assets/videos/testimonio-1.mp4'` to play real MP4 clips */
  testimonialVideo1: {
    id: 'testimonial-video-1',
    imageSrc: '/src/assets/images/testimonial_video_teen_1795758944070.jpg',
    alt: 'Video testimonio de estudiante joven compartiendo su avance en inglés en All American English',
    objectPosition: 'center 22%',
    fallbackGradient: 'from-[#1B2233] via-[#111E4C] to-[#0A0A0A]',
  },
  testimonialVideo2: {
    id: 'testimonial-video-2',
    imageSrc: '/src/assets/images/testimonial_video_parent_1795758944856.jpg',
    alt: 'Video testimonio de madre de familia contando la experiencia de su hijo en el programa Kids',
    objectPosition: 'center 20%',
    fallbackGradient: 'from-[#1E2538] via-[#111E4C] to-[#0A0A0A]',
  },
  testimonialVideo3: {
    id: 'testimonial-video-3',
    imageSrc: '/src/assets/images/testimonial_video_adult_1795758944328.jpg',
    alt: 'Video testimonio de estudiante profesional sobre su preparación para certificación internacional',
    objectPosition: 'center 20%',
    fallbackGradient: 'from-[#141D36] via-[#111E4C] to-[#0A0A0A]',
  },
} as const satisfies Record<string, MediaAsset>;
