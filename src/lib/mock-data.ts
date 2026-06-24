import type {
  Cliente,
  Conversacion,
  Requerimiento,
  Propuesta,
  ArticuloConocimiento,
  MetricaKPI,
  PuntoGrafica,
  ActividadIA,
  EtapaEmbudo,
} from "./types"

// ── Clientes ──────────────────────────────────────────────────────────────────

export const mockClientes: Cliente[] = [
  {
    id: "cli-001",
    nombre: "Ana García",
    empresa: "TechVentures S.A.",
    email: "ana.garcia@techventures.com",
    telefono: "+57 310 555 0101",
    estado: "activo",
    canal: "web",
    fechaRegistro: "2024-09-15",
    conversaciones: 3,
    requerimientos: 2,
    propuestas: 1,
    sector: "Tecnología",
    notas: "Cliente interesada en automatización de procesos de ventas.",
  },
  {
    id: "cli-002",
    nombre: "Carlos Mendoza",
    empresa: "Constructora del Norte",
    email: "c.mendoza@constrnorte.co",
    telefono: "+57 315 555 0202",
    estado: "activo",
    canal: "referido",
    fechaRegistro: "2024-10-03",
    conversaciones: 2,
    requerimientos: 2,
    propuestas: 2,
    sector: "Construcción",
  },
  {
    id: "cli-003",
    nombre: "Laura Rincón",
    empresa: "FinanceIQ Colombia",
    email: "lrincon@financeiq.co",
    telefono: "+57 321 555 0303",
    estado: "prospecto",
    canal: "email",
    fechaRegistro: "2024-11-20",
    conversaciones: 1,
    requerimientos: 1,
    propuestas: 0,
    sector: "Finanzas",
  },
  {
    id: "cli-004",
    nombre: "Diego Castillo",
    empresa: "LogiExpress",
    email: "dcastillo@logiexpress.com",
    telefono: "+57 300 555 0404",
    estado: "activo",
    canal: "whatsapp",
    fechaRegistro: "2024-08-07",
    conversaciones: 5,
    requerimientos: 4,
    propuestas: 3,
    sector: "Logística",
  },
  {
    id: "cli-005",
    nombre: "Sofía Herrera",
    empresa: "EduPlus",
    email: "sherrera@eduplus.co",
    telefono: "+57 311 555 0505",
    estado: "inactivo",
    canal: "llamada",
    fechaRegistro: "2024-07-14",
    conversaciones: 2,
    requerimientos: 1,
    propuestas: 1,
    sector: "Educación",
  },
  {
    id: "cli-006",
    nombre: "Andrés Vargas",
    empresa: "SaludVida IPS",
    email: "avargas@saludvida.com",
    telefono: "+57 317 555 0606",
    estado: "activo",
    canal: "web",
    fechaRegistro: "2025-01-08",
    conversaciones: 2,
    requerimientos: 1,
    propuestas: 1,
    sector: "Salud",
  },
  {
    id: "cli-007",
    nombre: "Mariana López",
    empresa: "Retail Express",
    email: "mlopez@retailexpress.co",
    telefono: "+57 318 555 0707",
    estado: "prospecto",
    canal: "web",
    fechaRegistro: "2025-02-12",
    conversaciones: 1,
    requerimientos: 0,
    propuestas: 0,
    sector: "Retail",
  },
]

// ── Conversaciones ────────────────────────────────────────────────────────────

export const mockConversaciones: Conversacion[] = [
  {
    id: "conv-001",
    clienteId: "cli-001",
    clienteNombre: "Ana García",
    clienteEmpresa: "TechVentures S.A.",
    estado: "analizada",
    fechaInicio: "2025-01-10T09:15:00Z",
    fechaFin: "2025-01-10T09:48:00Z",
    mensajes: [
      {
        id: "msg-001",
        conversacionId: "conv-001",
        tipo: "ia",
        contenido:
          "¡Hola Ana! Soy el asistente de CogniFlow. Estoy aquí para entender tus necesidades y ayudarte a encontrar la mejor solución. ¿Podrías contarme cuál es el principal desafío que enfrenta TechVentures hoy en día?",
        timestamp: "2025-01-10T09:15:00Z",
      },
      {
        id: "msg-002",
        conversacionId: "conv-001",
        tipo: "usuario",
        contenido:
          "Hola. El problema principal es que nuestro equipo de ventas pierde mucho tiempo en tareas manuales: seguimiento de clientes, creación de propuestas y coordinación interna. Necesitamos automatizar eso.",
        timestamp: "2025-01-10T09:17:30Z",
      },
      {
        id: "msg-003",
        conversacionId: "conv-001",
        tipo: "ia",
        contenido:
          "Entiendo perfectamente. La automatización del ciclo de ventas puede liberar hasta un 40% del tiempo de tu equipo. ¿Cuántas personas conforman el equipo de ventas actualmente y en qué canales operan (CRM, email, WhatsApp)?",
        timestamp: "2025-01-10T09:18:00Z",
      },
      {
        id: "msg-004",
        conversacionId: "conv-001",
        tipo: "usuario",
        contenido:
          "Somos 12 vendedores. Usamos Salesforce pero solo para registrar cierres. El seguimiento lo hacemos por WhatsApp y email de forma manual. No tenemos nada integrado.",
        timestamp: "2025-01-10T09:21:00Z",
      },
      {
        id: "msg-005",
        conversacionId: "conv-001",
        tipo: "ia",
        contenido:
          "Excelente contexto. Esto sugiere una oportunidad de integración entre canales y automatización de seguimiento. ¿Cuál es tu expectativa de tiempo para implementar una solución y cuál sería el presupuesto aproximado que manejas?",
        timestamp: "2025-01-10T09:22:00Z",
      },
      {
        id: "msg-006",
        conversacionId: "conv-001",
        tipo: "usuario",
        contenido:
          "Quisiéramos tener algo funcional en 3 meses. El presupuesto está entre 15 y 25 millones de pesos para el desarrollo, y luego un mantenimiento mensual razonable.",
        timestamp: "2025-01-10T09:26:00Z",
      },
      {
        id: "msg-007",
        conversacionId: "conv-001",
        tipo: "ia",
        contenido:
          "Perfecto. Con ese presupuesto y tiempo podemos diseñar una solución sólida. Finalmente, ¿hay alguna restricción tecnológica o preferencia específica? Por ejemplo, ¿necesitan que se integre con Salesforce existente?",
        timestamp: "2025-01-10T09:27:00Z",
      },
      {
        id: "msg-008",
        conversacionId: "conv-001",
        tipo: "usuario",
        contenido:
          "Sí, la integración con Salesforce es obligatoria. Y preferiblemente que sea en la nube, nada on-premise.",
        timestamp: "2025-01-10T09:30:00Z",
      },
    ],
    captura: {
      necesidades: [
        "Automatizar seguimiento de clientes",
        "Reducir tiempo en creación de propuestas",
        "Coordinar equipo de ventas (12 personas)",
      ],
      objetivos: [
        "Liberar tiempo operativo del equipo comercial",
        "Mejorar tasa de cierre mediante seguimiento oportuno",
        "Centralizar la información en un solo sistema",
      ],
      alcance:
        "Plataforma de automatización comercial integrada con Salesforce, con módulos de seguimiento, generación de propuestas y reportería.",
      expectativas: [
        "Implementación en 3 meses",
        "Presupuesto: $15-25M COP",
        "Solución cloud",
        "Integración obligatoria con Salesforce",
      ],
    },
    analisis: {
      necesidadesReales: [
        "Automatización del pipeline de ventas",
        "Integración de canales (WhatsApp, email, CRM)",
        "Reducción de tareas manuales repetitivas",
        "Visibilidad del estado de cada oportunidad",
      ],
      requerimientos: [
        "Módulo de seguimiento automático de leads",
        "Integración bidireccional con Salesforce",
        "Generador de propuestas desde plantillas",
        "Dashboard de métricas de ventas en tiempo real",
        "Notificaciones automáticas por WhatsApp/email",
      ],
      prioridades: [
        "Alta: Integración Salesforce",
        "Alta: Seguimiento automático de leads",
        "Media: Generador de propuestas",
        "Baja: Dashboard de métricas",
      ],
      oportunidades: [
        "Upsell a módulo de IA predictiva para scoring de leads",
        "Expansión a gestión de contratos digitales",
        "Capacitación y change management como servicio adicional",
      ],
      resumen:
        "TechVentures requiere una plataforma cloud de automatización comercial que integre sus canales actuales con Salesforce, eliminando tareas manuales de su equipo de 12 vendedores. El presupuesto y el tiempo son razonables para una implementación MVP en fase 1.",
    },
  },
  {
    id: "conv-002",
    clienteId: "cli-002",
    clienteNombre: "Carlos Mendoza",
    clienteEmpresa: "Constructora del Norte",
    estado: "completada",
    fechaInicio: "2025-01-22T14:00:00Z",
    fechaFin: "2025-01-22T14:35:00Z",
    mensajes: [
      {
        id: "msg-009",
        conversacionId: "conv-002",
        tipo: "ia",
        contenido:
          "Bienvenido Carlos. Cuéntame, ¿cuál es el principal reto que enfrenta Constructora del Norte en este momento?",
        timestamp: "2025-01-22T14:00:00Z",
      },
      {
        id: "msg-010",
        conversacionId: "conv-002",
        tipo: "usuario",
        contenido:
          "Tenemos problemas con la gestión de proyectos. Cada obra es un caos diferente: los ingenieros no reportan a tiempo, los proveedores fallan y los clientes siempre llaman preguntando por avances.",
        timestamp: "2025-01-22T14:03:00Z",
      },
      {
        id: "msg-011",
        conversacionId: "conv-002",
        tipo: "ia",
        contenido:
          "Entiendo, es un escenario muy común en el sector construcción. ¿Actualmente usan alguna herramienta digital para el seguimiento de obras o todo es manual/Excel?",
        timestamp: "2025-01-22T14:04:00Z",
      },
      {
        id: "msg-012",
        conversacionId: "conv-002",
        tipo: "usuario",
        contenido:
          "Solo Excel y grupos de WhatsApp. Queremos digitalizar todo pero no sabemos por dónde empezar.",
        timestamp: "2025-01-22T14:08:00Z",
      },
    ],
    captura: {
      necesidades: [
        "Digitalizar seguimiento de obras",
        "Mejorar comunicación con clientes",
        "Control de proveedores y materiales",
      ],
      objetivos: [
        "Reducir llamadas de clientes por estado de obra",
        "Reportes automáticos de avance",
        "Centralizar información de proyectos",
      ],
      alcance: "Sistema de gestión de proyectos de construcción con portal para clientes.",
      expectativas: [
        "Implementación gradual",
        "Fácil uso para ingenieros de campo",
        "Acceso móvil",
      ],
    },
  },
  {
    id: "conv-003",
    clienteId: "cli-003",
    clienteNombre: "Laura Rincón",
    clienteEmpresa: "FinanceIQ Colombia",
    estado: "en_curso",
    fechaInicio: "2025-02-14T10:30:00Z",
    mensajes: [
      {
        id: "msg-013",
        conversacionId: "conv-003",
        tipo: "ia",
        contenido:
          "Buenos días Laura. Estoy aquí para ayudarte a identificar la mejor solución para FinanceIQ. ¿Cuál es el mayor dolor que tienen hoy?",
        timestamp: "2025-02-14T10:30:00Z",
      },
      {
        id: "msg-014",
        conversacionId: "conv-003",
        tipo: "usuario",
        contenido:
          "Necesitamos un sistema de scoring crediticio más automatizado. Actualmente el análisis de cada solicitud toma 3 días hábiles y queremos reducirlo a horas.",
        timestamp: "2025-02-14T10:34:00Z",
      },
      {
        id: "msg-015",
        conversacionId: "conv-003",
        tipo: "ia",
        contenido:
          "Muy claro. La automatización del scoring puede reducir ese tiempo dramáticamente. ¿Cuántas solicitudes procesan por mes y qué fuentes de datos usan actualmente para el análisis?",
        timestamp: "2025-02-14T10:35:00Z",
      },
    ],
    captura: {
      necesidades: ["Automatizar scoring crediticio"],
      objetivos: ["Reducir tiempo de análisis de 3 días a pocas horas"],
      alcance: "En definición",
      expectativas: ["Alta velocidad", "Integración con burós de crédito"],
    },
  },
  {
    id: "conv-004",
    clienteId: "cli-004",
    clienteNombre: "Diego Castillo",
    clienteEmpresa: "LogiExpress",
    estado: "analizada",
    fechaInicio: "2024-12-05T08:00:00Z",
    fechaFin: "2024-12-05T08:52:00Z",
    mensajes: [
      {
        id: "msg-016",
        conversacionId: "conv-004",
        tipo: "ia",
        contenido:
          "Buenos días Diego. Cuéntame sobre los desafíos actuales de LogiExpress.",
        timestamp: "2024-12-05T08:00:00Z",
      },
      {
        id: "msg-017",
        conversacionId: "conv-004",
        tipo: "usuario",
        contenido:
          "Nuestro problema principal es la optimización de rutas. Tenemos 80 vehículos y los conductores deciden sus propias rutas. Esto genera ineficiencias enormes.",
        timestamp: "2024-12-05T08:04:00Z",
      },
    ],
    captura: {
      necesidades: ["Optimización de rutas de entrega"],
      objetivos: ["Reducir costos de combustible en 20%", "Mejorar tiempos de entrega"],
      alcance: "Sistema de ruteo inteligente para flota de 80 vehículos.",
      expectativas: ["Integración con GPS existente", "App para conductores"],
    },
    analisis: {
      necesidadesReales: [
        "Optimización algorítmica de rutas de entrega",
        "Visibilidad en tiempo real de la flota",
        "Reducción de costos operativos",
      ],
      requerimientos: [
        "Motor de ruteo inteligente (VRP solver)",
        "App móvil para conductores",
        "Dashboard de flota en tiempo real",
        "Integración con GPS tracker existente",
        "Reportes de eficiencia y KPIs",
      ],
      prioridades: [
        "Alta: Motor de ruteo",
        "Alta: App conductores",
        "Media: Dashboard flota",
        "Baja: Reportes avanzados",
      ],
      oportunidades: [
        "Módulo de mantenimiento preventivo de flota",
        "Integración con plataformas de e-commerce",
      ],
      resumen:
        "LogiExpress necesita digitalizar la operación de 80 vehículos con un sistema de ruteo inteligente. El potencial de ahorro es significativo.",
    },
  },
]

// ── Requerimientos ────────────────────────────────────────────────────────────

export const mockRequerimientos: Requerimiento[] = [
  {
    id: "req-001",
    clienteId: "cli-001",
    clienteNombre: "Ana García",
    clienteEmpresa: "TechVentures S.A.",
    conversacionId: "conv-001",
    titulo: "Plataforma de automatización comercial con integración Salesforce",
    estado: "aprobado",
    fechaCreacion: "2025-01-10T10:00:00Z",
    fechaActualizacion: "2025-01-12T15:30:00Z",
    necesidades: [
      "Eliminar tareas manuales del equipo de ventas (12 personas)",
      "Integrar canales de comunicación (WhatsApp, email, CRM)",
      "Automatizar seguimiento de oportunidades comerciales",
      "Centralizar información de clientes y prospectos",
    ],
    objetivos: [
      "Reducir tiempo administrativo del equipo en un 40%",
      "Aumentar la tasa de seguimiento oportuno al 100%",
      "Mejorar la visibilidad del pipeline de ventas",
      "Integración bidireccional con Salesforce existente",
    ],
    alcance:
      "Desarrollo de plataforma cloud de automatización comercial que incluye: (1) módulo de seguimiento automático de leads con notificaciones por WhatsApp y email; (2) integración bidireccional con Salesforce; (3) generador de propuestas desde plantillas configurables; (4) dashboard de métricas en tiempo real. El proyecto excluye la migración de datos históricos y la capacitación avanzada.",
    prioridades: [
      { item: "Integración con Salesforce", nivel: "alta" },
      { item: "Seguimiento automático de leads", nivel: "alta" },
      { item: "Notificaciones automáticas WhatsApp/Email", nivel: "alta" },
      { item: "Generador de propuestas", nivel: "media" },
      { item: "Dashboard de métricas", nivel: "media" },
      { item: "Reportes exportables", nivel: "baja" },
    ],
    restricciones: [
      "Solución 100% en la nube (no on-premise)",
      "Integración obligatoria con Salesforce Sales Cloud",
      "Presupuesto máximo: $25.000.000 COP para desarrollo",
      "Plazo de implementación: 3 meses",
      "Cumplimiento con normativas de protección de datos (Ley 1581)",
    ],
  },
  {
    id: "req-002",
    clienteId: "cli-002",
    clienteNombre: "Carlos Mendoza",
    clienteEmpresa: "Constructora del Norte",
    conversacionId: "conv-002",
    titulo: "Sistema de gestión digital de proyectos de construcción",
    estado: "revisado",
    fechaCreacion: "2025-01-23T09:00:00Z",
    fechaActualizacion: "2025-01-24T11:00:00Z",
    necesidades: [
      "Digitalizar el seguimiento de avance de obras",
      "Mejorar la comunicación con clientes sobre estado de proyectos",
      "Controlar proveedores y materiales por proyecto",
      "Reemplazar Excel y grupos de WhatsApp",
    ],
    objetivos: [
      "Reducir llamadas de clientes por estado de obra en 70%",
      "Automatizar reportes de avance semanales",
      "Centralizar documentación por proyecto",
      "Dar acceso móvil a ingenieros de campo",
    ],
    alcance:
      "Sistema web y móvil de gestión de proyectos de construcción con: (1) panel de seguimiento de obras con hitos y % de avance; (2) portal de clientes para consulta de estado; (3) módulo de gestión de proveedores y órdenes de compra; (4) app móvil para ingenieros de campo.",
    prioridades: [
      { item: "Panel de seguimiento de obras", nivel: "alta" },
      { item: "App móvil para ingenieros", nivel: "alta" },
      { item: "Portal de clientes", nivel: "media" },
      { item: "Gestión de proveedores", nivel: "media" },
      { item: "Reportes automáticos", nivel: "baja" },
    ],
    restricciones: [
      "Interfaz simple para uso de personal sin experiencia técnica",
      "Acceso offline en zonas sin conectividad",
      "Compatible con dispositivos Android básicos",
    ],
  },
  {
    id: "req-003",
    clienteId: "cli-003",
    clienteNombre: "Laura Rincón",
    clienteEmpresa: "FinanceIQ Colombia",
    conversacionId: "conv-003",
    titulo: "Motor de scoring crediticio automatizado con IA",
    estado: "borrador",
    fechaCreacion: "2025-02-14T11:30:00Z",
    fechaActualizacion: "2025-02-14T11:30:00Z",
    necesidades: [
      "Reducir tiempo de análisis crediticio de 3 días a pocas horas",
      "Automatizar consultas a burós de crédito",
      "Generar score con explicabilidad para el analista",
    ],
    objetivos: [
      "Procesar solicitudes en menos de 2 horas",
      "Reducir tasa de mora mediante mejor evaluación",
      "Cumplir regulaciones de la SFC",
    ],
    alcance: "Motor de scoring crediticio con modelos de ML e integración con DataCrédito y TransUnion.",
    prioridades: [
      { item: "Motor de scoring con ML", nivel: "alta" },
      { item: "Integración burós de crédito", nivel: "alta" },
      { item: "Panel de analista con explicabilidad", nivel: "media" },
    ],
    restricciones: [
      "Cumplimiento normativo SFC",
      "Auditoría de modelos requerida",
      "Datos sensibles — cumplimiento Ley 1581",
    ],
  },
  {
    id: "req-004",
    clienteId: "cli-004",
    clienteNombre: "Diego Castillo",
    clienteEmpresa: "LogiExpress",
    conversacionId: "conv-004",
    titulo: "Sistema de ruteo inteligente para flota de 80 vehículos",
    estado: "aprobado",
    fechaCreacion: "2024-12-06T09:00:00Z",
    fechaActualizacion: "2024-12-10T14:00:00Z",
    necesidades: [
      "Optimizar rutas de entrega de 80 vehículos",
      "Reducir costos de combustible",
      "Dar visibilidad en tiempo real a clientes",
    ],
    objetivos: [
      "Reducir costos de combustible en 20%",
      "Mejorar tiempo promedio de entrega en 30%",
      "Aumentar número de entregas por vehículo/día",
    ],
    alcance:
      "Plataforma de gestión de flota con motor de ruteo VRP, app para conductores y dashboard de control.",
    prioridades: [
      { item: "Motor de ruteo VRP", nivel: "alta" },
      { item: "App móvil conductores", nivel: "alta" },
      { item: "Integración GPS tracker", nivel: "alta" },
      { item: "Dashboard en tiempo real", nivel: "media" },
    ],
    restricciones: [
      "Integración con GPS tracker Teltonika existente",
      "App Android mínimo versión 8.0",
      "Funcionalidad offline para zonas sin cobertura",
    ],
  },
]

// ── Propuestas ────────────────────────────────────────────────────────────────

export const mockPropuestas: Propuesta[] = [
  {
    id: "prop-001",
    clienteId: "cli-001",
    clienteNombre: "Ana García",
    clienteEmpresa: "TechVentures S.A.",
    requerimientoId: "req-001",
    titulo: "Propuesta Comercial: Plataforma de Automatización Comercial",
    estado: "aceptada",
    fechaCreacion: "2025-01-15T10:00:00Z",
    fechaEnvio: "2025-01-16T08:00:00Z",
    validezDias: 30,
    items: [
      {
        nombre: "Análisis y arquitectura de solución",
        descripcion: "Levantamiento detallado de requerimientos, diseño de arquitectura cloud y plan de proyecto.",
        precio: 3500000,
        cantidad: 1,
      },
      {
        nombre: "Desarrollo módulo de seguimiento de leads",
        descripcion: "Automatización de seguimiento con notificaciones WhatsApp y email. Integración con Salesforce.",
        precio: 8000000,
        cantidad: 1,
      },
      {
        nombre: "Desarrollo generador de propuestas",
        descripcion: "Motor de generación de propuestas desde plantillas con variables dinámicas.",
        precio: 4500000,
        cantidad: 1,
      },
      {
        nombre: "Dashboard de métricas y reportería",
        descripcion: "Panel de control con KPIs de ventas, embudos y reportes exportables.",
        precio: 3000000,
        cantidad: 1,
      },
      {
        nombre: "Pruebas, despliegue y capacitación",
        descripcion: "QA completo, despliegue en AWS y capacitación al equipo (hasta 15 usuarios).",
        precio: 2000000,
        cantidad: 1,
      },
    ],
    totalEstimado: 21000000,
    lineamientosAplicados: [
      "Propuesta ajustada al presupuesto máximo definido por el cliente ($25M COP)",
      "Cronograma en 3 fases para cumplir el plazo de 3 meses",
      "Arquitectura cloud-first en AWS conforme a lineamiento de soluciones escalables",
      "Inclusión de capacitación según política de adopción tecnológica",
    ],
    resumenEjecutivo:
      "TechVentures S.A. requiere una solución que elimine las ineficiencias manuales de su equipo comercial de 12 personas. Proponemos una plataforma cloud integrada con Salesforce que automatiza el seguimiento de leads, genera propuestas desde plantillas y ofrece visibilidad total del pipeline, todo dentro de un presupuesto de $21M COP y un plazo de 12 semanas.",
    alcance: [
      "Integración bidireccional con Salesforce Sales Cloud",
      "Módulo de seguimiento automático con notificaciones por WhatsApp Business API y email",
      "Generador de propuestas con plantillas configurables",
      "Dashboard de métricas en tiempo real",
      "Despliegue en AWS con SLA del 99.9%",
      "Capacitación para hasta 15 usuarios",
    ],
    exclusiones: [
      "Migración de datos históricos de Salesforce",
      "Desarrollo de aplicación móvil nativa",
      "Licencias de terceros (Salesforce, WhatsApp Business API)",
      "Soporte post-garantía (se cotiza por separado)",
    ],
    metodologia: [
      "Fase 1 (semanas 1-4): Análisis, diseño y setup de infraestructura",
      "Fase 2 (semanas 5-10): Desarrollo iterativo con entregables quincenales",
      "Fase 3 (semanas 11-12): Pruebas de aceptación, despliegue y capacitación",
    ],
  },
  {
    id: "prop-002",
    clienteId: "cli-002",
    clienteNombre: "Carlos Mendoza",
    clienteEmpresa: "Constructora del Norte",
    requerimientoId: "req-002",
    titulo: "Propuesta: Sistema de Gestión de Obras — Fase 1",
    estado: "enviada",
    fechaCreacion: "2025-01-28T10:00:00Z",
    fechaEnvio: "2025-01-29T09:00:00Z",
    validezDias: 20,
    items: [
      {
        nombre: "Panel web de gestión de proyectos",
        descripcion: "Sistema web para registrar hitos, avances y documentos por obra.",
        precio: 6000000,
        cantidad: 1,
      },
      {
        nombre: "App móvil para ingenieros de campo",
        descripcion: "App Android con acceso offline para registrar avances y fotos desde la obra.",
        precio: 5000000,
        cantidad: 1,
      },
      {
        nombre: "Portal de clientes",
        descripcion: "Micro-portal donde los clientes consultan el estado de su proyecto.",
        precio: 2500000,
        cantidad: 1,
      },
    ],
    totalEstimado: 13500000,
    lineamientosAplicados: [
      "Diseño UX simplificado para usuarios no técnicos (lineamiento de usabilidad)",
      "App con soporte offline conforme al requerimiento de campo",
      "Presupuesto escalado para permitir Fase 2 posterior",
    ],
    resumenEjecutivo:
      "Proponemos digitalizar la gestión de obras de Constructora del Norte con un sistema web + app móvil offline. Esta Fase 1 cubre los módulos críticos: seguimiento de avance, app de campo y portal de clientes.",
    alcance: [
      "Sistema web de gestión de proyectos (hitos, avances, documentos)",
      "App Android con soporte offline",
      "Portal de clientes con actualización en tiempo real",
    ],
    exclusiones: [
      "Gestión de proveedores y compras (Fase 2)",
      "Integración contable",
      "Versión iOS de la app móvil",
    ],
    metodologia: [
      "Fase 1A (semanas 1-3): Diseño UX y configuración",
      "Fase 1B (semanas 4-8): Desarrollo del panel web y app",
      "Fase 1C (semanas 9-10): Portal de clientes y pruebas",
    ],
  },
  {
    id: "prop-003",
    clienteId: "cli-004",
    clienteNombre: "Diego Castillo",
    clienteEmpresa: "LogiExpress",
    requerimientoId: "req-004",
    titulo: "Propuesta: Plataforma de Ruteo Inteligente — LogiExpress",
    estado: "borrador",
    fechaCreacion: "2025-02-10T11:00:00Z",
    validezDias: 30,
    items: [
      {
        nombre: "Motor de ruteo VRP",
        descripcion: "Algoritmo de optimización de rutas considerando ventanas de tiempo, capacidades y restricciones.",
        precio: 12000000,
        cantidad: 1,
      },
      {
        nombre: "App Android para conductores",
        descripcion: "Aplicación con navegación en tiempo real, confirmación de entregas y modo offline.",
        precio: 7000000,
        cantidad: 1,
      },
      {
        nombre: "Integración GPS Teltonika",
        descripcion: "Conexión con tracker GPS existente para telemetría en tiempo real.",
        precio: 3000000,
        cantidad: 1,
      },
      {
        nombre: "Dashboard de control de flota",
        descripcion: "Panel web con mapa en tiempo real, KPIs de eficiencia y alertas.",
        precio: 4000000,
        cantidad: 1,
      },
    ],
    totalEstimado: 26000000,
    lineamientosAplicados: [
      "Solución escalable para crecimiento de flota",
      "Integración con hardware existente para minimizar inversión",
    ],
    resumenEjecutivo:
      "Propuesta inicial en elaboración para LogiExpress. Se estima una plataforma de gestión de flota con motor de ruteo inteligente que puede generar ahorros de hasta $8M COP/mes en combustible.",
    alcance: [
      "Motor de optimización de rutas VRP",
      "App Android para conductores con offline",
      "Integración GPS Teltonika",
      "Dashboard de flota en tiempo real",
    ],
    exclusiones: [
      "Sustitución del hardware GPS",
      "Gestión de mantenimiento de vehículos (módulo futuro)",
    ],
    metodologia: [
      "Fase 1 (semanas 1-5): Motor de ruteo y backend",
      "Fase 2 (semanas 6-10): App conductores e integración GPS",
      "Fase 3 (semanas 11-13): Dashboard y pruebas en campo",
    ],
  },
]

// ── Base de conocimiento ──────────────────────────────────────────────────────

export const mockArticulos: ArticuloConocimiento[] = [
  {
    id: "art-001",
    titulo: "Metodología de implementación ágil para proyectos SaaS",
    categoria: "metodologias",
    resumen: "Framework interno de 3 fases para proyectos de software con entregables quincenales y retrospectivas.",
    contenido:
      "Nuestra metodología de implementación se basa en sprints de 2 semanas con un proceso de Discovery inicial. Fase 1: Análisis y diseño (2-4 semanas). Fase 2: Desarrollo iterativo con demos quincenales al cliente. Fase 3: Pruebas de aceptación, despliegue y capacitación.",
    tags: ["metodología", "ágil", "SaaS", "sprints", "implementación"],
    fechaActualizacion: "2025-01-10",
    autor: "Equipo de Proyectos",
    vistas: 342,
  },
  {
    id: "art-002",
    titulo: "Catálogo de servicios — Automatización Comercial",
    categoria: "servicios",
    resumen: "Descripción detallada del portafolio de automatización: CRM, propuestas, seguimiento y reportería.",
    contenido:
      "Servicio 1: Integración CRM (Salesforce, HubSpot, Pipedrive). Servicio 2: Motor de propuestas automáticas. Servicio 3: Automatización de seguimiento con IA. Servicio 4: Dashboards de ventas en tiempo real.",
    tags: ["servicios", "CRM", "automatización", "propuestas", "comercial"],
    fechaActualizacion: "2025-02-01",
    autor: "Área Comercial",
    vistas: 512,
  },
  {
    id: "art-003",
    titulo: "Caso de éxito: Reducción del 45% en ciclo de ventas — Fintech",
    categoria: "casos_exito",
    resumen:
      "Cómo automatizamos el proceso comercial de una fintech, logrando reducir el ciclo de ventas de 21 a 12 días.",
    contenido:
      "Cliente: Fintech de crédito de consumo (confidencial). Problema: Ciclo de ventas largo por procesos manuales. Solución: Plataforma de automatización con scoring y propuestas automáticas. Resultado: Ciclo reducido de 21 a 12 días, aumento del 30% en conversión.",
    tags: ["caso de éxito", "fintech", "ventas", "automatización", "ROI"],
    fechaActualizacion: "2024-12-15",
    autor: "Gerencia de Proyectos",
    vistas: 891,
  },
  {
    id: "art-004",
    titulo: "Lineamientos comerciales — Política de precios y descuentos",
    categoria: "lineamientos",
    resumen: "Reglas de pricing, descuentos máximos por volumen y condiciones de negociación aprobadas.",
    contenido:
      "Descuento máximo sin aprobación de gerencia: 10%. Descuentos por volumen (proyectos > $50M): hasta 15% con aprobación. Condiciones de pago estándar: 40% anticipo, 40% entrega, 20% garantía. No se aplican descuentos a proyectos con margen < 35%.",
    tags: ["precios", "descuentos", "comercial", "política", "lineamientos"],
    fechaActualizacion: "2025-01-20",
    autor: "Dirección Comercial",
    vistas: 267,
  },
  {
    id: "art-005",
    titulo: "Buenas prácticas: Levantamiento de requerimientos con IA",
    categoria: "buenas_practicas",
    resumen: "Guía para maximizar la calidad del análisis de IA durante las conversaciones con prospectos.",
    contenido:
      "1. Siempre iniciar con preguntas abiertas sobre el dolor del cliente. 2. Profundizar en el impacto económico del problema. 3. Explorar restricciones tecnológicas y presupuestarias. 4. Validar expectativas de tiempo. 5. Identificar al decisor real del proyecto.",
    tags: ["requerimientos", "IA", "buenas prácticas", "conversación", "ventas"],
    fechaActualizacion: "2025-02-05",
    autor: "Equipo de IA",
    vistas: 445,
  },
  {
    id: "art-006",
    titulo: "Catálogo de servicios — Desarrollo de Software a Medida",
    categoria: "servicios",
    resumen: "Portafolio de desarrollo: web, móvil, APIs, integraciones y modernización de sistemas legados.",
    contenido:
      "Desarrollo web (React, Next.js, Vue). Desarrollo móvil (React Native, Android nativo). APIs REST y GraphQL. Integraciones con ERPs (SAP, Oracle). Modernización de sistemas legados.",
    tags: ["desarrollo", "software", "web", "móvil", "API"],
    fechaActualizacion: "2025-01-30",
    autor: "Área Técnica",
    vistas: 389,
  },
  {
    id: "art-007",
    titulo: "Caso de éxito: Optimización de flota — Empresa de transporte",
    categoria: "casos_exito",
    resumen: "Implementación de ruteo inteligente que redujo costos de combustible en 22% para una empresa de logística.",
    contenido:
      "Cliente: Empresa de logística de última milla. Flota: 60 vehículos. Problema: Rutas ineficientes, alto consumo de combustible. Solución: Motor VRP + App conductores. Resultado: 22% de ahorro en combustible, 18% más entregas/día.",
    tags: ["caso de éxito", "logística", "flota", "ruteo", "VRP"],
    fechaActualizacion: "2024-11-20",
    autor: "Gerencia de Proyectos",
    vistas: 634,
  },
  {
    id: "art-008",
    titulo: "Lineamientos técnicos — Stack tecnológico y arquitectura cloud",
    categoria: "lineamientos",
    resumen: "Decisiones tecnológicas de referencia: stacks aprobados, proveedores cloud y estándares de seguridad.",
    contenido:
      "Cloud preferido: AWS. Frontend: Next.js + React. Backend: Node.js / Python. Bases de datos: PostgreSQL (relacional), MongoDB (documental), Redis (caché). Contenedores: Docker + Kubernetes. CI/CD: GitHub Actions.",
    tags: ["arquitectura", "cloud", "AWS", "stack", "tecnología"],
    fechaActualizacion: "2025-02-10",
    autor: "CTO",
    vistas: 512,
  },
]

// ── Dashboard KPIs ────────────────────────────────────────────────────────────

export const mockKPIs: MetricaKPI[] = [
  {
    id: "kpi-001",
    titulo: "Clientes registrados",
    valor: 7,
    variacion: 16.7,
    icono: "Users",
    color: "indigo",
  },
  {
    id: "kpi-002",
    titulo: "Conversaciones activas",
    valor: 1,
    variacion: -50,
    icono: "MessageSquare",
    color: "blue",
  },
  {
    id: "kpi-003",
    titulo: "Requerimientos generados",
    valor: 4,
    variacion: 33.3,
    icono: "FileText",
    color: "violet",
  },
  {
    id: "kpi-004",
    titulo: "Propuestas elaboradas",
    valor: 3,
    variacion: 50,
    icono: "FileCheck",
    color: "green",
  },
]

// ── Gráfica mensual ───────────────────────────────────────────────────────────

export const mockGraficaMensual: PuntoGrafica[] = [
  { mes: "Sep", conversaciones: 3, requerimientos: 2, propuestas: 1, clientes: 2 },
  { mes: "Oct", conversaciones: 5, requerimientos: 3, propuestas: 2, clientes: 3 },
  { mes: "Nov", conversaciones: 4, requerimientos: 4, propuestas: 2, clientes: 1 },
  { mes: "Dic", conversaciones: 7, requerimientos: 5, propuestas: 3, clientes: 2 },
  { mes: "Ene", conversaciones: 9, requerimientos: 7, propuestas: 5, clientes: 3 },
  { mes: "Feb", conversaciones: 6, requerimientos: 4, propuestas: 3, clientes: 1 },
]

// ── Actividad IA ──────────────────────────────────────────────────────────────

export const mockActividadIA: ActividadIA[] = [
  {
    id: "act-001",
    tipo: "analisis",
    descripcion: "Análisis completado para la conversación con Ana García",
    timestamp: "2025-01-10T10:05:00Z",
    clienteNombre: "Ana García",
  },
  {
    id: "act-002",
    tipo: "requerimiento",
    descripcion: "Requerimiento generado automáticamente: Plataforma de automatización comercial",
    timestamp: "2025-01-10T10:08:00Z",
    clienteNombre: "Ana García",
  },
  {
    id: "act-003",
    tipo: "propuesta",
    descripcion: "Propuesta elaborada y lista para revisión",
    timestamp: "2025-01-15T10:30:00Z",
    clienteNombre: "Ana García",
  },
  {
    id: "act-004",
    tipo: "conversacion",
    descripcion: "Nueva conversación iniciada con Laura Rincón",
    timestamp: "2025-02-14T10:30:00Z",
    clienteNombre: "Laura Rincón",
  },
  {
    id: "act-005",
    tipo: "analisis",
    descripcion: "Análisis completado para la conversación con Diego Castillo",
    timestamp: "2024-12-05T09:00:00Z",
    clienteNombre: "Diego Castillo",
  },
]

// ── Embudo ────────────────────────────────────────────────────────────────────

export const mockEmbudo: EtapaEmbudo[] = [
  { nombre: "Prospectos", cantidad: 7, porcentaje: 100, color: "#818cf8" },
  { nombre: "Conversaciones", cantidad: 4, porcentaje: 57, color: "#6366f1" },
  { nombre: "Requerimientos", cantidad: 4, porcentaje: 57, color: "#4f46e5" },
  { nombre: "Propuestas", cantidad: 3, porcentaje: 43, color: "#4338ca" },
  { nombre: "Cerrados", cantidad: 1, porcentaje: 14, color: "#22c55e" },
]
