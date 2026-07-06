let professionals = [
  { id: "javiera", name: "Javiera", role: "Estética y evaluación", image: "./assets/e42d2a33a56741a3.jpg" },
  { id: "camila", name: "Dra. Camila", role: "HIFU y facial", image: "./assets/606c138e37c509c1.jpg" },
  { id: "natalia", name: "Natalia", role: "Bienestar y masajes", image: "./assets/76ec89dc7a4bbe69.jpg" },
];

const timeSlots = ["09:00", "10:00", "11:00", "12:00", "13:00", "15:00", "16:00"];
const weekDays = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const calendarDateByDay = {
  Domingo: "5 de julio",
  Lunes: "6 de julio",
  Martes: "7 de julio",
  Miércoles: "8 de julio",
  Jueves: "9 de julio",
  Viernes: "10 de julio",
  Sábado: "11 de julio",
};

const resources = [
  { name: "Máquina Trilaser", detail: "Depilación y packs corporales" },
  { name: "HIFU 12D", detail: "Control de topes por equipo" },
  { name: "Box facial", detail: "Tratamientos faciales compartidos" },
  { name: "Box corporal", detail: "Criolipólisis y evaluación corporal" },
  { name: "Sauna", detail: "Bloques PM y experiencias" },
];

const statusLabels = {
  requested: "Solicitada",
  confirmed: "Confirmada",
  rescheduled: "Reagendada",
  paid: "Pagada",
  attended: "Atendida",
  cancelled: "Cancelada",
};

const treatmentAmounts = {
  "Depilación Trilaser": 15000,
  "HIFU 12D facial": 30000,
  "Criolipólisis": 25000,
  "Hollywood Peeling": 20000,
  "Sauna + masaje": 18000,
  "Limpieza facial": 18000,
  "Evaluación corporal": 10000,
  "Bloqueo recurso": 0,
};

let appointments = [
  {
    id: "apt-1",
    patient: "Marcela R.",
    treatment: "Depilación Trilaser",
    professionalId: "javiera",
    day: "Martes",
    time: "09:00",
    status: "confirmed",
    resource: "Máquina Trilaser",
    source: "Formulario web",
    note: "Confirmada por administración",
  },
  {
    id: "apt-2",
    patient: "Camila P.",
    treatment: "HIFU 12D facial",
    professionalId: "camila",
    day: "Martes",
    time: "10:00",
    status: "paid",
    resource: "HIFU 12D",
    source: "WhatsApp",
    note: "Abono registrado por API de pago",
  },
  {
    id: "apt-3",
    patient: "Valentina M.",
    treatment: "Evaluación corporal",
    professionalId: "javiera",
    day: "Miércoles",
    time: "11:00",
    status: "requested",
    resource: "Sin recurso",
    source: "Instagram",
    note: "Pendiente de confirmación",
  },
  {
    id: "apt-4",
    patient: "Rocío G.",
    treatment: "Hollywood Peeling",
    professionalId: "natalia",
    day: "Jueves",
    time: "11:00",
    status: "confirmed",
    resource: "Box facial",
    source: "Formulario web",
    note: "Confirmada",
  },
  {
    id: "apt-5",
    patient: "Josefa L.",
    treatment: "Limpieza facial",
    professionalId: "natalia",
    day: "Viernes",
    time: "13:00",
    status: "attended",
    resource: "Box facial",
    source: "Teléfono",
    note: "Atención realizada",
  },
  {
    id: "apt-6",
    patient: "Fernanda S.",
    treatment: "Criolipólisis",
    professionalId: "javiera",
    day: "Martes",
    time: "15:00",
    status: "paid",
    resource: "Box corporal",
    source: "Instagram",
    note: "Pago asociado a cita",
  },
  {
    id: "apt-7",
    patient: "Paula V.",
    treatment: "Sauna + masaje",
    professionalId: "natalia",
    day: "Lunes",
    time: "16:00",
    status: "confirmed",
    resource: "Sauna",
    source: "WhatsApp",
    note: "Experiencia de regalo confirmada.",
  },
  {
    id: "apt-8",
    patient: "Isidora T.",
    treatment: "Depilación Trilaser",
    professionalId: "javiera",
    day: "Sábado",
    time: "10:00",
    status: "rescheduled",
    resource: "Máquina Trilaser",
    source: "Formulario web",
    note: "Reagendada desde viernes AM.",
  },
];

let requests = [
  {
    id: "req-1",
    patient: "Antonia Vargas",
    treatment: "Depilación Trilaser",
    preference: "Martes 7 de julio · 12:00 · con Javiera",
    professionalId: "javiera",
    requestDate: "2026-07-07",
    requestDay: "Martes",
    requestTime: "12:00",
    source: "Instagram",
    status: "Pendiente",
    note: "Cotizar sesiones y reservar evaluación.",
  },
  {
    id: "req-2",
    patient: "Daniela Castro",
    treatment: "Sauna + masaje",
    preference: "Viernes 10 de julio · 16:00 · con Natalia",
    professionalId: "natalia",
    requestDate: "2026-07-10",
    requestDay: "Viernes",
    requestTime: "16:00",
    source: "WhatsApp",
    status: "Pendiente",
    note: "Comprar experiencia de regalo.",
  },
  {
    id: "req-3",
    patient: "Carolina Muñoz",
    treatment: "HIFU 12D facial",
    preference: "Miércoles 8 de julio · 12:00 · con Dra. Camila",
    professionalId: "camila",
    requestDate: "2026-07-08",
    requestDay: "Miércoles",
    requestTime: "12:00",
    source: "Formulario web",
    status: "Pago",
    note: "Confirmar cupo y enviar pago de reserva.",
  },
];

const patientSeeds = [
  ["marcela-rojas", "Marcela Rojas", "+56 9 8421 3312", "marcela.rojas@demo.cl", "Formulario web", "Depilación Trilaser", "Javiera", "Fototipo III", 12, 9, 168000, ["VIP", "Tratamiento incompleto", "Oportunidad"], "Agendar sesión 3 de 6 en 30 días", "Ofrecer pack de mantención Trilaser"],
  ["camila-paz", "Camila Paz", "+56 9 6112 9044", "camila.paz@demo.cl", "WhatsApp", "HIFU 12D facial", "Dra. Camila", "Piel mixta", 28, 6, 210000, ["VIP", "Control próximo", "Oportunidad"], "Control post HIFU en 45 días", "Ofrecer limpieza facial previa al control"],
  ["fernanda-soto", "Fernanda Soto", "+56 9 7331 2208", "fernanda.soto@demo.cl", "Instagram", "Criolipólisis", "Javiera", "Corporal", 64, 4, 142000, ["Inactiva", "Tratamiento incompleto", "Oportunidad"], "Reactivar protocolo corporal", "Ofrecer evaluación corporal sin costo"],
  ["rocio-gatica", "Rocío Gatica", "+56 9 5520 1187", "rocio.gatica@demo.cl", "Formulario web", "Hollywood Peeling", "Natalia", "Piel grasa", 21, 3, 76000, ["Nueva", "Control próximo"], "Agendar control de luminosidad", "Sugerir rutina facial mensual"],
  ["antonia-vargas", "Antonia Vargas", "+56 9 7214 9102", "antonia.vargas@demo.cl", "Instagram", "Depilación Trilaser", "Javiera", "Fototipo II", 3, 1, 15000, ["Nueva", "Tratamiento incompleto"], "Confirmar evaluación y pack inicial", "Ofrecer pack 6 sesiones"],
  ["daniela-castro", "Daniela Castro", "+56 9 3381 0241", "daniela.castro@demo.cl", "WhatsApp", "Sauna + masaje", "Natalia", "Bienestar", 7, 2, 36000, ["Nueva", "Cumpleaños"], "Enviar saludo de cumpleaños y experiencia", "Gift card de cumpleaños"],
  ["carolina-munoz", "Carolina Muñoz", "+56 9 6204 1188", "carolina.munoz@demo.cl", "Formulario web", "HIFU 12D facial", "Dra. Camila", "Piel seca", 18, 5, 185000, ["VIP", "Control próximo"], "Confirmar pago de reserva", "Ofrecer control facial premium"],
  ["isidora-tapia", "Isidora Tapia", "+56 9 4102 7720", "isidora.tapia@demo.cl", "Formulario web", "Depilación Trilaser", "Javiera", "Fototipo IV", 43, 7, 132000, ["VIP", "Tratamiento incompleto"], "Reagendar sesión pendiente", "Recordar beneficio por continuidad"],
  ["paula-vergara", "Paula Vergara", "+56 9 5591 6402", "paula.vergara@demo.cl", "WhatsApp", "Sauna + masaje", "Natalia", "Bienestar", 5, 1, 18000, ["Nueva"], "Enviar indicaciones previas", "Ofrecer pack relajación mensual"],
  ["javiera-leiva", "Javiera Leiva", "+56 9 8014 3320", "javiera.leiva@demo.cl", "Instagram", "Limpieza facial", "Natalia", "Piel sensible", 91, 2, 42000, ["Inactiva", "Oportunidad"], "Recuperar paciente facial", "Campaña reactivación limpieza facial"],
  ["francisca-ortiz", "Francisca Ortiz", "+56 9 9002 4418", "francisca.ortiz@demo.cl", "Referida", "Criolipólisis", "Javiera", "Corporal", 32, 5, 175000, ["VIP", "Oportunidad"], "Agendar control de medidas", "Ofrecer segundo ciclo corporal"],
  ["valentina-morales", "Valentina Morales", "+56 9 6318 5571", "valentina.morales@demo.cl", "Instagram", "Evaluación corporal", "Javiera", "Corporal", 70, 1, 10000, ["Inactiva", "Oportunidad"], "Contactar por evaluación sin cierre", "Ofrecer pack introductorio"],
  ["josefa-lagos", "Josefa Lagos", "+56 9 7310 8842", "josefa.lagos@demo.cl", "Teléfono", "Limpieza facial", "Natalia", "Piel mixta", 14, 8, 146000, ["VIP", "Cumpleaños"], "Enviar regalo por fidelidad", "Gift card VIP"],
  ["sofia-herrera", "Sofía Herrera", "+56 9 4477 1890", "sofia.herrera@demo.cl", "Formulario web", "Hollywood Peeling", "Natalia", "Manchas leves", 37, 3, 62000, ["Control próximo", "Oportunidad"], "Sugerir segunda sesión", "Ofrecer pack luminosidad"],
  ["ignacia-rivera", "Ignacia Rivera", "+56 9 8220 7714", "ignacia.rivera@demo.cl", "WhatsApp", "Depilación Trilaser", "Javiera", "Fototipo III", 83, 4, 78000, ["Inactiva", "Tratamiento incompleto"], "Retomar sesiones pendientes", "Descuento de reactivación"],
  ["constanza-arias", "Constanza Arias", "+56 9 5204 6671", "constanza.arias@demo.cl", "Instagram", "HIFU 12D facial", "Dra. Camila", "Piel madura", 24, 6, 240000, ["VIP", "Control próximo"], "Agendar control HIFU", "Ofrecer mantenimiento facial"],
  ["maite-silva", "Maite Silva", "+56 9 6871 3300", "maite.silva@demo.cl", "Formulario web", "Limpieza facial", "Natalia", "Piel acneica", 2, 1, 18000, ["Nueva"], "Enviar cuidados post limpieza", "Sugerir control en 21 días"],
  ["barbara-reyes", "Bárbara Reyes", "+56 9 3011 9042", "barbara.reyes@demo.cl", "Referida", "Criolipólisis", "Javiera", "Corporal", 58, 3, 93000, ["Inactiva", "Oportunidad"], "Reactivar protocolo corporal", "Ofrecer evaluación + descuento"],
  ["natalia-fuentes", "Natalia Fuentes", "+56 9 9440 1213", "natalia.fuentes@demo.cl", "WhatsApp", "Sauna + masaje", "Natalia", "Bienestar", 16, 5, 90000, ["VIP"], "Ofrecer pack bienestar", "Pack mensual sauna"],
  ["paz-molina", "Paz Molina", "+56 9 7008 2291", "paz.molina@demo.cl", "Instagram", "Depilación Trilaser", "Javiera", "Fototipo II", 109, 6, 116000, ["Inactiva", "Tratamiento incompleto", "Oportunidad"], "Recuperar sesión final", "Mensaje cierre de pack"],
  ["catalina-bravo", "Catalina Bravo", "+56 9 5188 3301", "catalina.bravo@demo.cl", "Formulario web", "Hollywood Peeling", "Natalia", "Piel opaca", 11, 2, 40000, ["Nueva", "Control próximo"], "Agendar segunda sesión", "Ofrecer pack luminosidad"],
  ["trinidad-vega", "Trinidad Vega", "+56 9 6111 4810", "trinidad.vega@demo.cl", "Instagram", "Evaluación corporal", "Javiera", "Corporal", 46, 2, 35000, ["Oportunidad"], "Enviar propuesta de pack", "Cerrar pack corporal"],
  ["romina-salas", "Romina Salas", "+56 9 8822 6100", "romina.salas@demo.cl", "WhatsApp", "HIFU 12D facial", "Dra. Camila", "Piel mixta", 97, 4, 160000, ["Inactiva", "VIP", "Oportunidad"], "Reactivar control HIFU", "Invitar a control de evaluación"],
  ["elisa-carrasco", "Elisa Carrasco", "+56 9 4021 7712", "elisa.carrasco@demo.cl", "Teléfono", "Limpieza facial", "Natalia", "Piel sensible", 26, 7, 126000, ["VIP", "Cumpleaños"], "Preparar saludo y gift card", "Gift card cumpleaños"],
  ["martina-pizarro", "Martina Pizarro", "+56 9 5154 2280", "martina.pizarro@demo.cl", "Formulario web", "Depilación Trilaser", "Javiera", "Fototipo IV", 34, 2, 42000, ["Tratamiento incompleto"], "Agendar sesión 3 de 6", "Recordar continuidad del tratamiento"],
  ["renata-campos", "Renata Campos", "+56 9 7600 9981", "renata.campos@demo.cl", "Instagram", "Sauna + masaje", "Natalia", "Bienestar", 63, 2, 36000, ["Inactiva"], "Enviar campaña bienestar", "Invitar a pack relajación"],
  ["laura-ibarra", "Laura Ibarra", "+56 9 6144 2299", "laura.ibarra@demo.cl", "Referida", "Criolipólisis", "Javiera", "Corporal", 19, 6, 198000, ["VIP", "Control próximo"], "Control de medidas pendiente", "Ofrecer continuidad corporal"],
  ["agustina-peña", "Agustina Peña", "+56 9 3330 7718", "agustina.pena@demo.cl", "WhatsApp", "Hollywood Peeling", "Natalia", "Manchas", 75, 3, 60000, ["Inactiva", "Oportunidad"], "Reactivar plan facial", "Campaña anti manchas"],
  ["monserrat-nunez", "Monserrat Núñez", "+56 9 4410 5577", "monserrat.nunez@demo.cl", "Formulario web", "HIFU 12D facial", "Dra. Camila", "Piel madura", 6, 1, 30000, ["Nueva", "Oportunidad"], "Enviar indicaciones post HIFU", "Ofrecer control facial"],
  ["victoria-alvarez", "Victoria Álvarez", "+56 9 9901 2200", "victoria.alvarez@demo.cl", "Instagram", "Depilación Trilaser", "Javiera", "Fototipo III", 120, 10, 210000, ["VIP", "Inactiva", "Cumpleaños", "Oportunidad"], "Reactivar paciente VIP", "Gift card + sesión de mantención"],
];

const createPatientProfile = ([
  id,
  name,
  phone,
  email,
  origin,
  treatment,
  professional,
  skinType,
  lastVisitDays,
  totalVisits,
  totalSpent,
  segments,
  nextAction,
  opportunity,
]) => {
  const isInactive = segments.includes("Inactiva");
  const isVip = segments.includes("VIP");
  const isIncomplete = segments.includes("Tratamiento incompleto");
  const totalSessions = isIncomplete ? 6 : Math.max(3, Math.min(8, totalVisits + 1));
  const completedSessions = isIncomplete ? Math.min(totalVisits, totalSessions - 1) : Math.min(totalVisits, totalSessions);
  const lastVisitLabel = lastVisitDays <= 7 ? "esta semana" : `hace ${lastVisitDays} días`;

  return {
    id,
    name,
    phone,
    email,
    origin,
    status: isInactive ? "Inactiva" : isVip ? "VIP activa" : segments.includes("Nueva") ? "Paciente nueva" : "En seguimiento",
    skinType,
    contraindications: treatment.includes("HIFU")
      ? "Evitar procedimientos invasivos recientes"
      : treatment.includes("Peeling")
        ? "No usar exfoliantes 72 horas"
        : treatment.includes("Trilaser")
          ? "Evitar exposición solar directa"
          : "Sin alerta clínica relevante",
    nextAction,
    tags: [treatment, ...segments.slice(0, 2)],
    segments,
    phoneLabel: phone,
    totalVisits,
    totalSpent,
    lastVisitDays,
    lastVisitLabel,
    favoriteTreatment: treatment,
    professional,
    plan: {
      name: isIncomplete ? `Pack ${treatment}` : `Plan ${treatment}`,
      completed: completedSessions,
      total: totalSessions,
      nextDue: lastVisitDays > 45 ? "Pendiente de reactivación" : "Próximo control sugerido",
    },
    opportunity,
    loyalty: isVip
      ? "Candidata a beneficio VIP o gift card"
      : segments.includes("Cumpleaños")
        ? "Enviar saludo de cumpleaños con beneficio"
        : totalVisits >= 4
          ? "Puede recibir recompensa por continuidad"
          : "Seguir nutriendo relación",
    history: [
      {
        date: lastVisitDays <= 7 ? "05 julio 2026" : `${Math.max(1, 35 - Math.min(lastVisitDays, 34))} junio 2026`,
        treatment,
        professional,
        detail: `Última atención registrada ${lastVisitLabel}. Se mantiene seguimiento de evolución y próxima recomendación comercial.`,
      },
      {
        date: totalVisits > 1 ? "Mayo 2026" : "Primera visita",
        treatment: totalVisits > 1 ? "Control / evaluación" : "Ingreso paciente",
        professional,
        detail: totalVisits > 1
          ? "Se revisa tolerancia, satisfacción y continuidad del plan."
          : "Paciente ingresada al CRM desde solicitud o contacto manual.",
      },
    ],
    followUps: [
      nextAction,
      isInactive ? "Enviar mensaje de recuperación manual" : "Confirmar próxima recomendación",
      segments.includes("Cumpleaños") ? "Preparar saludo con gift card" : opportunity,
    ],
  };
};

const patientProfiles = patientSeeds.map(createPatientProfile);

let selectedProfessional = "all";
let selectedRequestId = requests[0]?.id ?? "";
let requestToScheduleId = "";
let currentCalendarView = "week";
let selectedDay = "Martes";
let selectedPatientSegment = "all";
let selectedPatientId = patientProfiles[0].id;

const crmSegments = [
  { id: "all", label: "Todos", description: "Base completa de pacientes" },
  { id: "vip", label: "VIP", description: "Alta frecuencia o mayor valor", predicate: (patient) => patient.segments.includes("VIP") },
  { id: "new", label: "Nuevas", description: "Ingresaron hace poco", predicate: (patient) => patient.segments.includes("Nueva") },
  { id: "inactive", label: "Inactivas", description: "Más de 60 días sin visita", predicate: (patient) => patient.segments.includes("Inactiva") },
  { id: "birthday", label: "Cumpleaños", description: "Candidatas a saludo o gift card", predicate: (patient) => patient.segments.includes("Cumpleaños") },
  { id: "incomplete", label: "Tratamiento incompleto", description: "Sesiones pendientes", predicate: (patient) => patient.segments.includes("Tratamiento incompleto") },
  { id: "opportunity", label: "Oportunidad", description: "Posible recompra o reactivación", predicate: (patient) => patient.segments.includes("Oportunidad") },
];

const viewCopy = {
  agenda: {
    eyebrow: "Etapa 1 · Demo operativa",
    title: "Agenda semanal centralizada",
    copy: "Crear, editar, reagendar y mover horas dentro de una agenda por día, profesional y recurso.",
  },
  solicitudes: {
    eyebrow: "Etapa 1 · Recepción",
    title: "Solicitudes de pacientes",
    copy: "Registrar entradas desde web, Instagram, WhatsApp o teléfono.",
  },
  profesionales: {
    eyebrow: "Etapa 1 · Equipo",
    title: "Profesionales y disponibilidad",
    copy: "Agregar profesionales y revisar carga semanal.",
  },
  pacientes: {
    eyebrow: "Etapa 2 · CRM clínico",
    title: "CRM clínico/comercial",
    copy: "Ficha 360, segmentos, pacientes inactivas, fidelización y campañas manuales.",
  },
  pagos: {
    eyebrow: "Etapa 3 · Integración",
    title: "Pagos conectados a la agenda",
    copy: "Comparar flujo manual asistido y flujo automatizado con API de pago.",
  },
  etapas: {
    eyebrow: "Propuesta comercial",
    title: "Etapas de venta",
    copy: "Mostrar cómo se implementa el sistema sin vender todo de golpe.",
  },
  configuracion: {
    eyebrow: "Parámetros",
    title: "Configuración del sistema",
    copy: "Reglas base que luego se guardan en la plataforma real.",
  },
};

const navButtons = document.querySelectorAll(".side-nav button");
const viewPanels = document.querySelectorAll("[data-view-panel]");
const viewEyebrow = document.querySelector("[data-view-eyebrow]");
const viewTitle = document.querySelector("[data-view-title]");
const viewCopyEl = document.querySelector("[data-view-copy]");
const scheduleEl = document.querySelector("[data-schedule]");
const calendarTitleEl = document.querySelector("[data-calendar-title]");
const professionalFilterEl = document.querySelector("[data-professional-filter]");
const requestListEl = document.querySelector("[data-request-list]");
const requestListFullEl = document.querySelector("[data-request-list-full]");
const requestDetailEl = document.querySelector("[data-request-detail]");
const requestForm = document.querySelector("[data-request-form]");
const requestProfessionalSelect = document.querySelector("[data-request-professional]");
const requestTreatmentSelect = document.querySelector('[data-request-form] [name="treatment"]');
const requestDateInput = document.querySelector("[data-request-date]");
const requestTimeSelect = document.querySelector("[data-request-time]");
const requestAvailabilityEl = document.querySelector("[data-request-availability]");
const patientGridEl = document.querySelector("[data-patient-grid]");
const patientProfileEl = document.querySelector("[data-patient-profile]");
const crmMetricsEl = document.querySelector("[data-crm-metrics]");
const patientSegmentsEl = document.querySelector("[data-patient-segments]");
const segmentSummaryEl = document.querySelector("[data-segment-summary]");
const crmFollowupsEl = document.querySelector("[data-crm-followups]");
const crmLoyaltyEl = document.querySelector("[data-crm-loyalty]");
const crmCampaignsEl = document.querySelector("[data-crm-campaigns]");
const professionalCardsEl = document.querySelector("[data-professional-cards]");
const paymentsListEl = document.querySelector("[data-payments-list]");
const resourceListEl = document.querySelector("[data-resource-list]");
const requestBadgeEl = document.querySelector("[data-request-badge]");
const searchInput = document.querySelector("[data-search]");
const appointmentModal = document.querySelector("[data-appointment-modal]");
const appointmentForm = document.querySelector("[data-appointment-form]");
const professionalForm = document.querySelector("[data-professional-form]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalEyebrow = document.querySelector("[data-modal-eyebrow]");
const deleteButton = document.querySelector("[data-delete-appointment]");
const statusAppointmentSelect = document.querySelector("[data-status-appointment]");
const professionalSelect = document.querySelector("[data-professional-select]");
const toastEl = document.querySelector("[data-toast]");

const formatCLP = (amount) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);

const getProfessional = (id) => professionals.find((professional) => professional.id === id);

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const getDayIndex = (day) => {
  const index = weekDays.indexOf(day);
  return index >= 0 ? index : weekDays.indexOf(selectedDay);
};

const sortByDayTime = (a, b) => {
  const dayDiff = getDayIndex(a.day) - getDayIndex(b.day);
  return dayDiff || a.time.localeCompare(b.time);
};

const detectPreferredDay = (preference = "") =>
  weekDays.find((day) => slugify(preference).includes(slugify(day))) ?? selectedDay;

const detectPreferredTime = (preference = "") =>
  timeSlots.find((time) => preference.includes(time)) ?? "";

const getDayFromDate = (dateValue) => {
  if (!dateValue) return selectedDay;
  const date = new Date(`${dateValue}T12:00:00`);
  const day = new Intl.DateTimeFormat("es-CL", { weekday: "long" }).format(date);
  return day.charAt(0).toUpperCase() + day.slice(1);
};

const formatDateLabel = (dateValue) => {
  if (!dateValue) return "Sin fecha";
  const date = new Date(`${dateValue}T12:00:00`);
  const label = new Intl.DateTimeFormat("es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const getResourceForTreatment = (treatment = "") => {
  if (treatment.includes("HIFU")) return "HIFU 12D";
  if (treatment.includes("Trilaser")) return "Máquina Trilaser";
  if (treatment.includes("Criolipólisis")) return "Box corporal";
  if (treatment.includes("Sauna")) return "Sauna";
  if (treatment.includes("Limpieza") || treatment.includes("Peeling")) return "Box facial";
  return "Sin recurso";
};

const isSlotAvailable = ({ professionalId, day, time, resource, id = "" }) =>
  !appointments.some(
    (appointment) =>
      appointment.id !== id &&
      appointment.status !== "cancelled" &&
      appointment.day === day &&
      appointment.time === time &&
      (appointment.professionalId === professionalId ||
        (resource && resource !== "Sin recurso" && appointment.resource === resource))
  );

const getAvailableTimes = (professionalId, dateValue, treatment = "") => {
  const day = getDayFromDate(dateValue);
  const resource = getResourceForTreatment(treatment);
  return timeSlots.filter((time) => isSlotAvailable({ professionalId, day, time, resource }));
};

const getRequestPreferenceCopy = (request) => {
  if (request.requestDate && request.requestTime) {
    const professional = getProfessional(request.professionalId)?.name ?? "profesional por definir";
    return `${formatDateLabel(request.requestDate)} · ${request.requestTime} · con ${professional}`;
  }

  return request.preference || "Sin preferencia definida";
};

const renderAppointmentButton = (appointment, options = {}) => {
  const professional = getProfessional(appointment.professionalId);
  const meta = [
    statusLabels[appointment.status],
    options.showProfessional ? professional?.name : "",
    appointment.resource,
  ].filter(Boolean);

  return `
    <button class="appointment ${appointment.status}${options.dim ? " is-dimmed" : ""}" type="button" data-appointment-id="${appointment.id}">
      <strong>${appointment.patient}</strong>
      <span>${appointment.treatment}</span>
      <small>${meta.join(" · ")}</small>
    </button>
  `;
};

const patientMatchesSearch = (patient) => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return true;
  return [
    patient.name,
    patient.phone,
    patient.email,
    patient.origin,
    patient.status,
    patient.favoriteTreatment,
    patient.professional,
    patient.segments.join(" "),
    patient.opportunity,
  ]
    .join(" ")
    .toLowerCase()
    .includes(query);
};

const patientMatchesSegment = (patient) => {
  const segment = crmSegments.find((item) => item.id === selectedPatientSegment);
  return !segment?.predicate || segment.predicate(patient);
};

const getFilteredPatients = () =>
  patientProfiles.filter((patient) => patientMatchesSegment(patient) && patientMatchesSearch(patient));

const getPatientMessage = (patient, type = "followup") => {
  if (type === "gift") {
    return `Hola ${patient.name.split(" ")[0]}, desde Beauty Center queremos agradecer tu preferencia. Tenemos una gift card preparada para tu próxima atención. ¿Te gustaría que te ayudemos a reservar?`;
  }

  if (type === "reactivation") {
    return `Hola ${patient.name.split(" ")[0]}, vimos que ha pasado un tiempo desde tu última visita a Beauty Center. Podemos ayudarte a retomar tu ${patient.favoriteTreatment} con una recomendación personalizada.`;
  }

  return `Hola ${patient.name.split(" ")[0]}, te escribimos de Beauty Center. ${patient.nextAction}. ¿Quieres que te ayudemos a reservar una hora?`;
};

const getPhoneDigits = (phone) => phone.replace(/\D/g, "");

const getWhatsappLink = (patient, type = "followup") =>
  `https://wa.me/${getPhoneDigits(patient.phone)}?text=${encodeURIComponent(getPatientMessage(patient, type))}`;

const getEmailLink = (patient, type = "followup") => {
  const subject = type === "gift" ? "Gift card Beauty Center" : "Seguimiento Beauty Center";
  return `mailto:${patient.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(getPatientMessage(patient, type))}`;
};

const getSegmentCount = (segment) =>
  segment.predicate ? patientProfiles.filter(segment.predicate).length : patientProfiles.length;

const setActiveButton = (buttons, activeButton, className = "is-active") => {
  buttons.forEach((button) => button.classList.toggle(className, button === activeButton));
};

const showToast = (message) => {
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
};

const appointmentMatchesSearch = (appointment) => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return true;
  const professional = getProfessional(appointment.professionalId)?.name ?? "";
  return [appointment.patient, appointment.treatment, professional, appointment.day, appointment.status, appointment.source, appointment.resource]
    .join(" ")
    .toLowerCase()
    .includes(query);
};

const requestMatchesSearch = (request) => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return true;
  const professional = getProfessional(request.professionalId)?.name ?? "";
  return [request.patient, request.treatment, getRequestPreferenceCopy(request), professional, request.source, request.status]
    .join(" ")
    .toLowerCase()
    .includes(query);
};

const renderMetrics = () => {
  const activeAppointments = appointments.filter((appointment) => appointment.status !== "cancelled");
  const pendingRequests = requests.filter((request) => request.status !== "Agendada").length;
  const confirmed = activeAppointments.filter((appointment) => appointment.status === "confirmed").length;
  const paid = activeAppointments.filter((appointment) => appointment.status === "paid").length;
  const resourcesInUse = new Set(
    activeAppointments
      .map((appointment) => appointment.resource)
      .filter((resource) => resource && resource !== "Sin recurso")
  );
  const pendingPayments = activeAppointments.filter((appointment) =>
    ["requested", "confirmed"].includes(appointment.status)
  ).length;

  document.querySelector('[data-metric="appointments"]').textContent = activeAppointments.length;
  document.querySelector('[data-metric-copy="appointments"]').textContent = `${confirmed} confirmadas, ${paid} pagadas, ${pendingRequests} solicitudes por revisar`;
  document.querySelector('[data-metric="requests"]').textContent = pendingRequests;
  document.querySelector('[data-metric="resources"]').textContent = resourcesInUse.size;
  document.querySelector('[data-metric-copy="resources"]').textContent =
    resourcesInUse.size > 0
      ? `${Array.from(resourcesInUse).slice(0, 3).join(", ")} reservados esta semana`
      : "Sin máquinas o boxes reservados";
  document.querySelector('[data-metric="payments"]').textContent = pendingPayments;
  document.querySelector('[data-metric-copy="payments"]').textContent = pendingPayments === 1 ? "1 cita esperando abono o confirmación" : `${pendingPayments} citas esperando abono o confirmación`;
  requestBadgeEl.textContent = `${pendingRequests} pendientes`;
};

const renderProfessionalFilters = () => {
  const buttons = [
    `<button class="${selectedProfessional === "all" ? "is-selected" : ""}" type="button" data-professional="all">Todos</button>`,
    ...professionals.map(
      (professional) =>
        `<button class="${selectedProfessional === professional.id ? "is-selected" : ""}" type="button" data-professional="${professional.id}">${professional.name}</button>`
    ),
  ];
  professionalFilterEl.innerHTML = buttons.join("");
};

const renderProfessionalOptions = () => {
  professionalSelect.innerHTML = professionals
    .map((professional) => `<option value="${professional.id}">${professional.name}</option>`)
    .join("");
};

const renderRequestScheduler = () => {
  const selectedProfessionalValue = requestProfessionalSelect.value || (professionals[0]?.id ?? "javiera");
  const selectedTimeValue = requestTimeSelect.value;

  requestProfessionalSelect.innerHTML = professionals
    .map((professional) => `<option value="${professional.id}">${professional.name}</option>`)
    .join("");
  requestProfessionalSelect.value = professionals.some((professional) => professional.id === selectedProfessionalValue)
    ? selectedProfessionalValue
    : (professionals[0]?.id ?? "javiera");

  if (!requestDateInput.value) {
    requestDateInput.value = "2026-07-05";
  }

  const availableTimes = getAvailableTimes(
    requestProfessionalSelect.value,
    requestDateInput.value,
    requestTreatmentSelect.value
  );

  requestTimeSelect.innerHTML = availableTimes.length
    ? availableTimes.map((time) => `<option value="${time}">${time}</option>`).join("")
    : `<option value="">Sin horas disponibles</option>`;
  requestTimeSelect.disabled = availableTimes.length === 0;

  if (availableTimes.includes(selectedTimeValue)) {
    requestTimeSelect.value = selectedTimeValue;
  }

  const day = getDayFromDate(requestDateInput.value);
  const professional = getProfessional(requestProfessionalSelect.value)?.name ?? "profesional";
  requestAvailabilityEl.textContent = availableTimes.length
    ? `${formatDateLabel(requestDateInput.value)} · ${professional} · ${availableTimes.length} horas disponibles`
    : `${formatDateLabel(requestDateInput.value)} · ${professional} sin horas libres para este tratamiento`;

  requestDateInput.setCustomValidity(weekDays.includes(day) ? "" : "Selecciona una fecha dentro de la semana visible.");
};

const renderDaySchedule = () => {
  const columns = professionals.map((professional) => `<span role="columnheader">${professional.name}</span>`).join("");
  const rows = timeSlots
    .map((time) => {
      const cells = professionals
        .map((professional) => {
          const appointment = appointments.find(
            (item) =>
              item.day === selectedDay &&
              item.time === time &&
              item.professionalId === professional.id &&
              item.status !== "cancelled"
          );

          if (!appointment) {
            return `
              <div role="cell">
                <button class="empty-slot" type="button" data-new-slot data-day="${selectedDay}" data-time="${time}" data-professional-id="${professional.id}">
                  + Agendar
                </button>
              </div>
            `;
          }

          const shouldDim =
            (selectedProfessional !== "all" && appointment.professionalId !== selectedProfessional) ||
            !appointmentMatchesSearch(appointment);

          return `
            <div role="cell">
              ${renderAppointmentButton(appointment, { dim: shouldDim })}
            </div>
          `;
        })
        .join("");

      return `
        <div class="schedule-row" role="row">
          <span class="time" role="cell">${time}</span>
          ${cells}
        </div>
      `;
    })
    .join("");

  scheduleEl.className = "schedule-table day-view";
  scheduleEl.style.setProperty("--schedule-columns", professionals.length);
  scheduleEl.innerHTML = `
    <div class="schedule-head" role="row">
      <span role="columnheader">Hora</span>
      ${columns}
    </div>
    ${rows}
  `;
};

const renderWeekSchedule = () => {
  const columns = weekDays.map((day) => `<span role="columnheader">${day}</span>`).join("");
  const defaultProfessionalId = selectedProfessional === "all" ? professionals[0]?.id : selectedProfessional;
  const rows = timeSlots
    .map((time) => {
      const cells = weekDays
        .map((day) => {
          const cellAppointments = appointments
            .filter(
              (appointment) =>
                appointment.day === day &&
                appointment.time === time &&
                appointment.status !== "cancelled" &&
                (selectedProfessional === "all" || appointment.professionalId === selectedProfessional) &&
                appointmentMatchesSearch(appointment)
            )
            .sort(sortByDayTime);

          if (!cellAppointments.length) {
            return `
              <div role="cell">
                <button class="empty-slot" type="button" data-new-slot data-day="${day}" data-time="${time}" data-professional-id="${defaultProfessionalId}">
                  + Agendar
                </button>
              </div>
            `;
          }

          return `
            <div role="cell">
              <div class="appointment-stack">
                ${cellAppointments.map((appointment) => renderAppointmentButton(appointment, { showProfessional: true })).join("")}
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="schedule-row" role="row">
          <span class="time" role="cell">${time}</span>
          ${cells}
        </div>
      `;
    })
    .join("");

  scheduleEl.className = "schedule-table week-view";
  scheduleEl.style.setProperty("--schedule-columns", weekDays.length);
  scheduleEl.innerHTML = `
    <div class="schedule-head" role="row">
      <span role="columnheader">Hora</span>
      ${columns}
    </div>
    ${rows}
  `;
};

const renderMonthSchedule = () => {
  const paidAppointments = appointments.filter((item) => item.status === "paid" || item.status === "attended").length;
  scheduleEl.className = "schedule-summary";
  scheduleEl.style.removeProperty("--schedule-columns");
  scheduleEl.innerHTML = `
    <div class="timeline-grid month">
      <article class="timeline-card">
        <span>Horas del mes</span>
        <strong>286</strong>
        <small>Proyección basada en semanas activas</small>
      </article>
      <article class="timeline-card">
        <span>Pagos confirmados</span>
        <strong>${paidAppointments + 148}</strong>
        <small>Citas pagadas o atendidas</small>
      </article>
      <article class="timeline-card">
        <span>Tratamiento fuerte</span>
        <strong>Trilaser</strong>
        <small>Alta repetición de reservas</small>
      </article>
      <article class="timeline-card">
        <span>Oportunidad</span>
        <strong>Recordatorios</strong>
        <small>Reducir ausencias y pendientes</small>
      </article>
    </div>
    <div class="summary-note">
      <strong>Lectura mensual</strong>
      <p>En la versión real, esta vista se alimenta de datos guardados y permite comparar ventas, horas, tratamientos y pagos pendientes.</p>
    </div>
  `;
};

const renderSchedule = () => {
  renderProfessionalFilters();
  document.querySelectorAll("[data-calendar-view]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.calendarView === currentCalendarView);
  });
  calendarTitleEl.textContent =
    currentCalendarView === "month"
      ? "Julio 2026"
      : currentCalendarView === "day"
        ? `${selectedDay} ${calendarDateByDay[selectedDay] ?? ""}`.trim()
        : "Semana del 5 al 11 de julio";
  if (currentCalendarView === "week") {
    renderWeekSchedule();
    return;
  }
  if (currentCalendarView === "month") {
    renderMonthSchedule();
    return;
  }
  renderDaySchedule();
};

const renderRequestButton = (request) => {
  const isActive = request.id === selectedRequestId;
  const hidden = !requestMatchesSearch(request);
  return `
    <button class="request-item${isActive ? " is-active" : ""}${hidden ? " is-hidden" : ""}" type="button" data-request="${request.id}">
      <span>
        <strong>${request.patient}</strong>
        <small>${request.treatment} · ${request.source} · ${getRequestPreferenceCopy(request)}</small>
      </span>
      <em>${request.status}</em>
    </button>
  `;
};

const renderRequestCard = (request) => {
  const hidden = !requestMatchesSearch(request);
  return `
    <article class="request-card${hidden ? " is-hidden" : ""}">
      <div>
        <strong>${request.patient}</strong>
        <span>${request.treatment}</span>
        <small>${getRequestPreferenceCopy(request)} · ${request.source}</small>
        <p>${request.note}</p>
      </div>
      <div class="request-actions">
        <em>${request.status}</em>
        <button class="primary-button" type="button" data-confirm-request="${request.id}">Agendar</button>
        <button class="ghost-button" type="button" data-mark-contacted="${request.id}">Contactada</button>
      </div>
    </article>
  `;
};

const renderRequestDetail = () => {
  const request = requests.find((item) => item.id === selectedRequestId) ?? requests[0];

  if (!request) {
    requestDetailEl.innerHTML = `<p>No hay solicitudes pendientes.</p>`;
    return;
  }

  requestDetailEl.innerHTML = `
    <div>
      <span>Paciente</span>
      <strong>${request.patient}</strong>
    </div>
    <div>
      <span>Tratamiento</span>
      <strong>${request.treatment}</strong>
    </div>
    <div>
      <span>Preferencia</span>
      <strong>${getRequestPreferenceCopy(request)}</strong>
    </div>
    <p>Objetivo: ${request.note} Origen registrado: ${request.source}.</p>
    <div class="detail-actions">
      <button class="primary-button" type="button" data-confirm-request="${request.id}">Confirmar hora</button>
      <button class="ghost-button" type="button" data-mark-contacted="${request.id}">Marcar contactada</button>
    </div>
  `;
};

const renderRequests = () => {
  requestListEl.innerHTML = requests.map(renderRequestButton).join("");
  requestListFullEl.innerHTML = requests.map(renderRequestCard).join("");
  renderRequestDetail();
};

const renderCrmMetrics = () => {
  const vip = patientProfiles.filter((patient) => patient.segments.includes("VIP")).length;
  const inactive = patientProfiles.filter((patient) => patient.segments.includes("Inactiva")).length;
  const birthdays = patientProfiles.filter((patient) => patient.segments.includes("Cumpleaños")).length;
  const opportunities = patientProfiles.filter((patient) => patient.segments.includes("Oportunidad")).length;

  crmMetricsEl.innerHTML = `
    <article>
      <span>Total pacientes</span>
      <strong>${patientProfiles.length}</strong>
      <small>Base demo clínica estética</small>
    </article>
    <article>
      <span>Pacientes VIP</span>
      <strong>${vip}</strong>
      <small>Alta frecuencia o mayor valor</small>
    </article>
    <article>
      <span>Inactivas</span>
      <strong>${inactive}</strong>
      <small>Más de 60 días sin visita</small>
    </article>
    <article>
      <span>Acciones sugeridas</span>
      <strong>${birthdays + opportunities}</strong>
      <small>Cumpleaños, gift cards y recompras</small>
    </article>
  `;
};

const renderPatientSegments = () => {
  patientSegmentsEl.innerHTML = crmSegments
    .map(
      (segment) => `
        <button class="${selectedPatientSegment === segment.id ? "is-selected" : ""}" type="button" data-patient-segment="${segment.id}">
          <span>${segment.label}</span>
          <strong>${getSegmentCount(segment)}</strong>
        </button>
      `
    )
    .join("");
};

const renderPatients = () => {
  renderCrmMetrics();
  renderPatientSegments();

  const filteredPatients = getFilteredPatients();
  if (filteredPatients.length && !filteredPatients.some((patient) => patient.id === selectedPatientId)) {
    selectedPatientId = filteredPatients[0].id;
  }

  const selectedSegment = crmSegments.find((segment) => segment.id === selectedPatientSegment) ?? crmSegments[0];
  segmentSummaryEl.textContent = `${filteredPatients.length} pacientes · ${selectedSegment.description}`;

  patientGridEl.innerHTML = filteredPatients.length
    ? filteredPatients
        .map(
          (patient) => `
            <button class="patient-card${patient.id === selectedPatientId ? " is-active" : ""}" type="button" data-patient-id="${patient.id}">
              <span>${patient.status}</span>
              <strong>${patient.name}</strong>
              <small>${patient.favoriteTreatment} · ${patient.professional}</small>
              <p>${patient.origin} · última visita ${patient.lastVisitLabel}</p>
              <div class="patient-card-tags">
                ${patient.segments.slice(0, 3).map((segment) => `<em>${segment}</em>`).join("")}
              </div>
            </button>
          `
        )
        .join("")
    : `<p class="empty-state">No hay pacientes para este segmento con la búsqueda actual.</p>`;

  renderPatientProfile();
  renderCrmActionPanels();
};

const renderPatientProfile = () => {
  const patient = patientProfiles.find((item) => item.id === selectedPatientId) ?? getFilteredPatients()[0] ?? patientProfiles[0];
  if (!patient) return;
  const planPercent = Math.round((patient.plan.completed / patient.plan.total) * 100);

  patientProfileEl.innerHTML = `
    <div class="panel-header compact">
      <div>
        <p class="eyebrow">Ficha 360</p>
        <h2>${patient.name}</h2>
      </div>
      <span class="badge">${patient.status}</span>
    </div>

    <div class="crm-contact-actions">
      <a class="primary-button" href="${getWhatsappLink(patient)}" target="_blank" rel="noreferrer">Enviar WhatsApp</a>
      <a class="ghost-button" href="${getEmailLink(patient)}">Enviar correo</a>
      <a class="ghost-button" href="${getWhatsappLink(patient, "gift")}" target="_blank" rel="noreferrer">Gift card</a>
    </div>

    <div class="patient-summary">
      <div>
        <span>WhatsApp</span>
        <strong>${patient.phone}</strong>
      </div>
      <div>
        <span>Correo</span>
        <strong>${patient.email}</strong>
      </div>
      <div>
        <span>Origen</span>
        <strong>${patient.origin}</strong>
      </div>
      <div>
        <span>Última visita</span>
        <strong>${patient.lastVisitLabel}</strong>
      </div>
      <div>
        <span>Atenciones</span>
        <strong>${patient.totalVisits}</strong>
      </div>
      <div>
        <span>Total estimado</span>
        <strong>${formatCLP(patient.totalSpent)}</strong>
      </div>
    </div>

    <div class="tag-row">
      ${patient.segments.map((tag) => `<span>${tag}</span>`).join("")}
    </div>

    <div class="crm-plan-card">
      <div>
        <span>Plan de tratamiento</span>
        <strong>${patient.plan.name}</strong>
        <small>${patient.plan.completed} de ${patient.plan.total} sesiones · ${patient.plan.nextDue}</small>
      </div>
      <div class="progress-track" aria-label="Avance del tratamiento">
        <span style="width: ${planPercent}%"></span>
      </div>
    </div>

    <div class="history-panel">
      <h3>Historial de atenciones</h3>
      ${patient.history
        .map(
          (item) => `
            <article>
              <span>${item.date}</span>
              <strong>${item.treatment}</strong>
              <small>${item.professional}</small>
              <p>${item.detail}</p>
            </article>
          `
        )
        .join("")}
    </div>

    <div class="patient-followup">
      <h3>Seguimiento y observaciones</h3>
      <div>
        ${patient.followUps.map((followUp) => `<span>${followUp}</span>`).join("")}
      </div>
      <p><strong>Próxima acción:</strong> ${patient.nextAction}</p>
    </div>

    <div class="crm-opportunity-card">
      <span>Oportunidad de venta</span>
      <strong>${patient.opportunity}</strong>
      <p>${patient.loyalty}</p>
    </div>

    <div class="message-preview">
      <span>Mensaje manual preparado</span>
      <p>${getPatientMessage(patient, patient.segments.includes("Inactiva") ? "reactivation" : "followup")}</p>
    </div>
  `;
};

const renderCrmActionPanels = () => {
  const inactivePatients = patientProfiles
    .filter((patient) => patient.segments.includes("Inactiva") || patient.segments.includes("Tratamiento incompleto"))
    .sort((a, b) => b.lastVisitDays - a.lastVisitDays)
    .slice(0, 6);
  const loyaltyPatients = patientProfiles
    .filter((patient) => patient.segments.includes("VIP") || patient.segments.includes("Cumpleaños"))
    .sort((a, b) => b.totalVisits - a.totalVisits)
    .slice(0, 5);

  crmFollowupsEl.innerHTML = `
    <div class="panel-header compact">
      <div>
        <p class="eyebrow">Manual asistido</p>
        <h2>Seguimientos prioritarios</h2>
      </div>
      <span class="badge">Sin API</span>
    </div>
    <div class="crm-task-list">
      ${inactivePatients
        .map(
          (patient) => `
            <article>
              <div>
                <strong>${patient.name}</strong>
                <span>${patient.lastVisitDays} días sin visita · ${patient.favoriteTreatment}</span>
              </div>
              <a class="ghost-button" href="${getWhatsappLink(patient, "reactivation")}" target="_blank" rel="noreferrer">WhatsApp</a>
            </article>
          `
        )
        .join("")}
    </div>
  `;

  crmLoyaltyEl.innerHTML = `
    <div class="panel-header compact">
      <div>
        <p class="eyebrow">Fidelización</p>
        <h2>Gift cards y VIP</h2>
      </div>
    </div>
    <div class="crm-task-list compact-list">
      ${loyaltyPatients
        .map(
          (patient) => `
            <article>
              <div>
                <strong>${patient.name}</strong>
                <span>${patient.totalVisits} visitas · ${patient.loyalty}</span>
              </div>
              <a class="ghost-button" href="${getEmailLink(patient, "gift")}">Correo</a>
            </article>
          `
        )
        .join("")}
    </div>
  `;

  crmCampaignsEl.innerHTML = `
    <div class="panel-header compact">
      <div>
        <p class="eyebrow">Campañas manuales</p>
        <h2>Plantillas listas</h2>
      </div>
    </div>
    <div class="campaign-list">
      <article>
        <strong>Reactivar inactivas</strong>
        <span>${getSegmentCount(crmSegments.find((item) => item.id === "inactive"))} pacientes</span>
        <p>Mensaje de recuperación con evaluación o beneficio.</p>
      </article>
      <article>
        <strong>Cumpleaños + gift card</strong>
        <span>${getSegmentCount(crmSegments.find((item) => item.id === "birthday"))} pacientes</span>
        <p>Saludo personalizado con regalo canjeable.</p>
      </article>
      <article>
        <strong>Tratamiento incompleto</strong>
        <span>${getSegmentCount(crmSegments.find((item) => item.id === "incomplete"))} pacientes</span>
        <p>Recordatorio de sesiones pendientes y continuidad.</p>
      </article>
    </div>
  `;
};

const renderProfessionalCards = () => {
  professionalCardsEl.innerHTML = professionals
    .map((professional) => {
      const professionalAppointments = appointments
        .filter((appointment) => appointment.professionalId === professional.id && appointment.status !== "cancelled")
        .sort(sortByDayTime);
      const count = professionalAppointments.length;
      return `
        <article class="professional-card">
          <img src="${professional.image}" alt="" />
          <div>
            <strong>${professional.name}</strong>
            <span>${professional.role}</span>
            <small>${count} horas activas esta semana</small>
            <div class="professional-schedule">
              ${
                professionalAppointments.length
                  ? professionalAppointments
                      .map(
                        (appointment) => `
                          <span>${appointment.day} ${appointment.time} · ${appointment.treatment} · ${appointment.patient}</span>
                        `
                      )
                      .join("")
                  : "<span>Sin horas asignadas esta semana</span>"
              }
            </div>
          </div>
          <button class="ghost-button" type="button" data-edit-professional="${professional.id}">Editar</button>
        </article>
      `;
    })
    .join("");
};

const renderResources = () => {
  resourceListEl.innerHTML = resources
    .map((resource) => {
      const reservations = appointments
        .filter((appointment) => appointment.resource === resource.name && appointment.status !== "cancelled")
        .sort(sortByDayTime)
        .slice(0, 3);
      const reservationCopy = reservations.length
        ? reservations.map((appointment) => `${appointment.day} ${appointment.time}`).join(" · ")
        : "Sin reservas activas";

      return `
        <button class="resource-item" type="button" data-resource="${resource.name}">
          <span>${resource.name}</span>
          <strong>${resource.detail}</strong>
          <small>${reservationCopy}</small>
        </button>
      `;
    })
    .join("");
};

const renderStatusController = () => {
  const activeAppointments = appointments.filter((appointment) => appointment.status !== "cancelled");
  statusAppointmentSelect.innerHTML = activeAppointments
    .sort(sortByDayTime)
    .map((appointment) => `<option value="${appointment.id}">${appointment.day} ${appointment.time} · ${appointment.patient} · ${statusLabels[appointment.status]}</option>`)
    .join("");
};

const renderPayments = () => {
  const paymentRows = appointments
    .filter((appointment) => appointment.status !== "cancelled")
    .map((appointment) => {
      const amount = treatmentAmounts[appointment.treatment] ?? 15000;
      const paymentStatus = appointment.status === "paid" || appointment.status === "attended" ? "Pagado" : "Pendiente";
      const code = appointment.id.toUpperCase().replace("APT-", "BC-");
      const suggestedMode = appointment.source === "Formulario web" ? "API sugerida" : "Manual asistido";

      return `
        <article class="payment-row">
          <div>
            <span>${code}</span>
            <strong>${appointment.patient}</strong>
            <small>${appointment.treatment} · ${appointment.day} ${appointment.time} · ${getProfessional(appointment.professionalId)?.name ?? "Sin profesional"}</small>
          </div>
          <div>
            <strong>${formatCLP(amount)}</strong>
            <em>${paymentStatus}</em>
            <small>${suggestedMode}</small>
          </div>
          <button class="ghost-button" type="button" data-create-payment="${appointment.id}">Crear cobro API</button>
          <button class="primary-button" type="button" data-pay-appointment="${appointment.id}">Marcar pago recibido</button>
        </article>
      `;
    })
    .join("");

  paymentsListEl.innerHTML = paymentRows;
};

const renderAll = () => {
  renderProfessionalOptions();
  renderRequestScheduler();
  renderMetrics();
  renderSchedule();
  renderRequests();
  renderPatients();
  renderProfessionalCards();
  renderResources();
  renderStatusController();
  renderPayments();
};

const openAppointmentModal = (appointment = null, defaults = {}) => {
  renderProfessionalOptions();
  appointmentForm.reset();
  const data =
    appointment ??
    {
      id: "",
      patient: defaults.patient ?? "",
      treatment: defaults.treatment ?? "Depilación Trilaser",
      professionalId: defaults.professionalId ?? professionals[0]?.id ?? "javiera",
      day: defaults.day ?? selectedDay,
      time: defaults.time ?? "09:00",
      status: defaults.status ?? "requested",
      resource: defaults.resource ?? "Sin recurso",
      source: defaults.source ?? "Formulario web",
      note: defaults.note ?? "",
    };

  appointmentForm.elements.id.value = data.id;
  appointmentForm.elements.patient.value = data.patient;
  appointmentForm.elements.treatment.value = data.treatment;
  appointmentForm.elements.professionalId.value = data.professionalId;
  appointmentForm.elements.day.value = data.day ?? selectedDay;
  appointmentForm.elements.time.value = data.time;
  appointmentForm.elements.status.value = data.status;
  appointmentForm.elements.resource.value = data.resource;
  appointmentForm.elements.source.value = data.source;
  appointmentForm.elements.note.value = data.note;

  const isEditing = Boolean(data.id);
  modalEyebrow.textContent = isEditing ? "Editar / reagendar" : "Nueva hora";
  modalTitle.textContent = isEditing ? `Editar hora de ${data.patient}` : "Crear hora manual";
  deleteButton.hidden = !isEditing;

  if (typeof appointmentModal.showModal === "function") {
    appointmentModal.showModal();
  }
};

const hasSlotConflict = (candidate) =>
  appointments.some(
    (appointment) =>
      appointment.id !== candidate.id &&
      appointment.status !== "cancelled" &&
      appointment.day === candidate.day &&
      appointment.time === candidate.time &&
      (appointment.professionalId === candidate.professionalId ||
        (candidate.resource !== "Sin recurso" && appointment.resource === candidate.resource))
  );

const findFirstAvailableSlot = (professionalId, day = selectedDay) =>
  timeSlots.find(
    (time) =>
      !appointments.some(
        (appointment) =>
          appointment.status !== "cancelled" &&
          appointment.day === day &&
          appointment.professionalId === professionalId &&
          appointment.time === time
      )
  ) ?? timeSlots[0];

const saveAppointment = (event) => {
  event.preventDefault();
  const formData = new FormData(appointmentForm);
  const appointment = {
    id: formData.get("id") || `apt-${Date.now()}`,
    patient: formData.get("patient").toString().trim(),
    treatment: formData.get("treatment"),
    professionalId: formData.get("professionalId"),
    day: formData.get("day"),
    time: formData.get("time"),
    status: formData.get("status"),
    resource: formData.get("resource"),
    source: formData.get("source"),
    note: formData.get("note").toString().trim(),
  };

  if (!appointment.patient) {
    showToast("Falta ingresar el nombre de la paciente.");
    return;
  }

  if (hasSlotConflict(appointment)) {
    showToast("Ese profesional o recurso ya tiene una reserva en ese día y horario.");
    return;
  }

  const existingIndex = appointments.findIndex((item) => item.id === appointment.id);
  if (existingIndex >= 0) {
    appointments[existingIndex] = appointment;
    showToast("Hora actualizada en la agenda.");
  } else {
    appointments.push(appointment);
    showToast("Nueva hora creada en la agenda.");
  }

  if (requestToScheduleId) {
    const request = requests.find((item) => item.id === requestToScheduleId);
    if (request) request.status = "Agendada";
    requestToScheduleId = "";
  }

  appointmentModal.close();
  renderAll();
};

const deleteAppointment = () => {
  const id = appointmentForm.elements.id.value;
  appointments = appointments.filter((appointment) => appointment.id !== id);
  appointmentModal.close();
  renderAll();
  showToast("Hora eliminada de la agenda.");
};

const confirmRequest = (requestId) => {
  const request = requests.find((item) => item.id === requestId);
  if (!request) return;
  requestToScheduleId = requestId;
  const preferredProfessionalId = request.professionalId ?? (request.preference.toLowerCase().includes("camila")
    ? "camila"
    : request.preference.toLowerCase().includes("natalia")
      ? "natalia"
      : professionals[0]?.id ?? "javiera");
  const preferredDay = request.requestDay ?? detectPreferredDay(request.preference);
  const preferredTime = request.requestTime ?? (detectPreferredTime(request.preference) || findFirstAvailableSlot(preferredProfessionalId, preferredDay));

  openAppointmentModal(null, {
    patient: request.patient,
    treatment: request.treatment,
    professionalId: preferredProfessionalId,
    day: preferredDay,
    time: preferredTime,
    status: "confirmed",
    resource: getResourceForTreatment(request.treatment),
    source: request.source,
    note: `Creada desde solicitud ${request.id}.`,
  });
};

const markRequestContacted = (requestId) => {
  const request = requests.find((item) => item.id === requestId);
  if (!request) return;
  request.status = "Contactada";
  renderAll();
  showToast("Solicitud marcada como contactada.");
};

const addManualRequest = (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const professionalId = formData.get("professionalId");
  const requestDate = formData.get("date");
  const requestDay = getDayFromDate(requestDate);
  const requestTime = formData.get("time");
  const professional = getProfessional(professionalId);

  if (!requestTime) {
    showToast("No hay horas disponibles para esa fecha y profesional.");
    return;
  }

  requests.unshift({
    id: `req-${Date.now()}`,
    patient: formData.get("patient").toString().trim(),
    treatment: formData.get("treatment"),
    preference: `${formatDateLabel(requestDate)} · ${requestTime} · con ${professional?.name ?? "profesional"}`,
    professionalId,
    requestDate,
    requestDay,
    requestTime,
    source: formData.get("source"),
    status: "Pendiente",
    note: "Solicitud registrada manualmente por administración con horario sugerido.",
  });

  selectedRequestId = requests[0].id;
  form.reset();
  renderAll();
  showToast("Solicitud manual registrada.");
};

const saveProfessional = (event) => {
  event.preventDefault();
  const formData = new FormData(professionalForm);
  const id = formData.get("id").toString();
  const name = formData.get("name").toString().trim();
  const role = formData.get("role").toString().trim();

  if (!name || !role) {
    showToast("Falta nombre o especialidad.");
    return;
  }

  if (id) {
    professionals = professionals.map((professional) =>
      professional.id === id ? { ...professional, name, role } : professional
    );
    showToast("Profesional actualizada.");
  } else {
    const newId = `${slugify(name)}-${Date.now().toString().slice(-4)}`;
    professionals.push({ id: newId, name, role, image: "./assets/logo-beauty-center.jpg" });
    showToast("Profesional agregada a la agenda.");
  }

  professionalForm.reset();
  renderAll();
};

const editProfessional = (professionalId) => {
  const professional = getProfessional(professionalId);
  if (!professional) return;
  professionalForm.elements.id.value = professional.id;
  professionalForm.elements.name.value = professional.name;
  professionalForm.elements.role.value = professional.role;
  showToast("Profesional cargada para edición.");
};

const setAppointmentStatus = (status) => {
  const appointmentId = statusAppointmentSelect.value;
  const appointment = appointments.find((item) => item.id === appointmentId);
  if (!appointment) return;
  appointment.status = status;
  renderAll();
  showToast(`Cita marcada como ${statusLabels[status].toLowerCase()}.`);
};

const simulatePayment = (appointmentId) => {
  const appointment = appointments.find((item) => item.id === appointmentId);
  if (!appointment) return;
  appointment.status = "paid";
  appointment.note = "Pago confirmado por simulación API.";
  renderAll();
  showToast("Pago confirmado: la cita quedó marcada como pagada.");
};

document.addEventListener("click", (event) => {
  const navButton = event.target.closest("[data-view]");
  if (navButton) {
    const view = navButton.dataset.view;
    setActiveButton(navButtons, navButton);
    viewPanels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === view));
    viewEyebrow.textContent = viewCopy[view].eyebrow;
    viewTitle.textContent = viewCopy[view].title;
    viewCopyEl.textContent = viewCopy[view].copy;
    return;
  }

  const appointmentButton = event.target.closest("[data-appointment-id]");
  if (appointmentButton) {
    const appointment = appointments.find((item) => item.id === appointmentButton.dataset.appointmentId);
    openAppointmentModal(appointment);
    return;
  }

  const emptySlotButton = event.target.closest("[data-new-slot]");
  if (emptySlotButton) {
    openAppointmentModal(null, {
      day: emptySlotButton.dataset.day ?? selectedDay,
      time: emptySlotButton.dataset.time,
      professionalId: emptySlotButton.dataset.professionalId,
    });
    return;
  }

  const resourceButton = event.target.closest("[data-resource]");
  if (resourceButton) {
    openAppointmentModal(null, {
      patient: "Bloqueo interno",
      treatment: "Bloqueo recurso",
      professionalId: selectedProfessional === "all" ? professionals[0]?.id ?? "javiera" : selectedProfessional,
      day: selectedDay,
      time: findFirstAvailableSlot(selectedProfessional === "all" ? professionals[0]?.id ?? "javiera" : selectedProfessional, selectedDay),
      status: "confirmed",
      resource: resourceButton.dataset.resource,
      source: "Manual interno",
      note: "Reserva creada desde panel de recursos.",
    });
    return;
  }

  const requestButton = event.target.closest("[data-request]");
  if (requestButton) {
    selectedRequestId = requestButton.dataset.request;
    renderRequests();
    return;
  }

  const patientButton = event.target.closest("[data-patient-id]");
  if (patientButton) {
    selectedPatientId = patientButton.dataset.patientId;
    renderPatients();
    return;
  }

  const patientSegmentButton = event.target.closest("[data-patient-segment]");
  if (patientSegmentButton) {
    selectedPatientSegment = patientSegmentButton.dataset.patientSegment;
    const firstPatient = getFilteredPatients()[0];
    if (firstPatient) selectedPatientId = firstPatient.id;
    renderPatients();
    return;
  }

  const confirmButton = event.target.closest("[data-confirm-request]");
  if (confirmButton) {
    confirmRequest(confirmButton.dataset.confirmRequest);
    return;
  }

  const contactedButton = event.target.closest("[data-mark-contacted]");
  if (contactedButton) {
    markRequestContacted(contactedButton.dataset.markContacted);
    return;
  }

  const editProfessionalButton = event.target.closest("[data-edit-professional]");
  if (editProfessionalButton) {
    editProfessional(editProfessionalButton.dataset.editProfessional);
    return;
  }

  const clearProfessionalButton = event.target.closest("[data-clear-professional-form]");
  if (clearProfessionalButton) {
    professionalForm.reset();
    showToast("Formulario de profesional limpio.");
    return;
  }

  const statusButton = event.target.closest("[data-set-status]");
  if (statusButton) {
    setAppointmentStatus(statusButton.dataset.setStatus);
    return;
  }

  const createPaymentButton = event.target.closest("[data-create-payment]");
  if (createPaymentButton) {
    showToast("Demo: el sistema crearía un cobro API ligado a esta cita.");
    return;
  }

  const payButton = event.target.closest("[data-pay-appointment]");
  if (payButton) {
    simulatePayment(payButton.dataset.payAppointment);
    return;
  }

  const closeButton = event.target.closest("[data-close-modal]");
  if (closeButton) {
    requestToScheduleId = "";
    appointmentModal.close();
  }
});

document.querySelector("[data-open-appointment]").addEventListener("click", () => openAppointmentModal());

document.querySelector("[data-export]").addEventListener("click", () => {
  showToast("Demo: en la versión real esto exportaría la agenda del día.");
});

document.querySelectorAll("[data-calendar-view]").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButton(document.querySelectorAll("[data-calendar-view]"), button, "is-selected");
    currentCalendarView = button.dataset.calendarView;
    renderSchedule();
  });
});

document.addEventListener("click", (event) => {
  const professionalButton = event.target.closest("[data-professional]");
  if (!professionalButton) return;
  selectedProfessional = professionalButton.dataset.professional;
  renderSchedule();
});

searchInput.addEventListener("input", renderAll);
appointmentForm.addEventListener("submit", saveAppointment);
deleteButton.addEventListener("click", deleteAppointment);
requestForm.addEventListener("submit", addManualRequest);
requestProfessionalSelect.addEventListener("change", renderRequestScheduler);
requestDateInput.addEventListener("change", renderRequestScheduler);
requestTreatmentSelect.addEventListener("change", renderRequestScheduler);
professionalForm.addEventListener("submit", saveProfessional);

renderAll();
