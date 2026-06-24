// ── Clientes ──────────────────────────────────────────────────────────────────

export type EstadoCliente = "activo" | "inactivo" | "prospecto" | "archivado"
export type CanalOrigen = "web" | "whatsapp" | "email" | "referido" | "llamada"

export interface Cliente {
  id: string
  nombre: string
  empresa: string
  email: string
  telefono: string
  estado: EstadoCliente
  canal: CanalOrigen
  fechaRegistro: string
  conversaciones: number
  requerimientos: number
  propuestas: number
  avatarUrl?: string
  sector?: string
  notas?: string
}

// ── Conversaciones ────────────────────────────────────────────────────────────

export type EstadoConversacion = "en_curso" | "completada" | "analizada"

export interface Mensaje {
  id: string
  conversacionId: string
  tipo: "usuario" | "ia"
  contenido: string
  timestamp: string
}

export interface CapturaConversacion {
  necesidades: string[]
  objetivos: string[]
  alcance: string
  expectativas: string[]
}

export interface AnalisisConversacion {
  necesidadesReales: string[]
  requerimientos: string[]
  prioridades: string[]
  oportunidades: string[]
  resumen: string
}

export interface Conversacion {
  id: string
  clienteId: string
  clienteNombre: string
  clienteEmpresa: string
  estado: EstadoConversacion
  fechaInicio: string
  fechaFin?: string
  mensajes: Mensaje[]
  captura?: CapturaConversacion
  analisis?: AnalisisConversacion
}

// ── Requerimientos ────────────────────────────────────────────────────────────

export type PrioridadItem = "alta" | "media" | "baja"
export type EstadoRequerimiento = "borrador" | "revisado" | "aprobado"

export interface ItemPrioridad {
  item: string
  nivel: PrioridadItem
}

export interface Requerimiento {
  id: string
  clienteId: string
  clienteNombre: string
  clienteEmpresa: string
  conversacionId: string
  titulo: string
  estado: EstadoRequerimiento
  fechaCreacion: string
  fechaActualizacion: string
  necesidades: string[]
  objetivos: string[]
  alcance: string
  prioridades: ItemPrioridad[]
  restricciones: string[]
}

// ── Propuestas ────────────────────────────────────────────────────────────────

export type EstadoPropuesta = "borrador" | "enviada" | "aceptada" | "rechazada"

export interface ItemPropuesta {
  nombre: string
  descripcion: string
  precio: number
  cantidad: number
}

export interface Propuesta {
  id: string
  clienteId: string
  clienteNombre: string
  clienteEmpresa: string
  requerimientoId: string
  titulo: string
  estado: EstadoPropuesta
  fechaCreacion: string
  fechaEnvio?: string
  validezDias: number
  items: ItemPropuesta[]
  totalEstimado: number
  lineamientosAplicados: string[]
  resumenEjecutivo: string
  alcance: string[]
  exclusiones: string[]
  metodologia: string[]
}

// ── Base de conocimiento ──────────────────────────────────────────────────────

export type CategoriaConocimiento =
  | "servicios"
  | "metodologias"
  | "casos_exito"
  | "lineamientos"
  | "buenas_practicas"

export interface ArticuloConocimiento {
  id: string
  titulo: string
  categoria: CategoriaConocimiento
  resumen: string
  contenido: string
  tags: string[]
  fechaActualizacion: string
  autor: string
  vistas: number
}

// ── Métricas / Dashboard ──────────────────────────────────────────────────────

export interface MetricaKPI {
  id: string
  titulo: string
  valor: number
  variacion: number
  unidad?: string
  icono: string
  color: string
}

export interface PuntoGrafica {
  mes: string
  conversaciones: number
  requerimientos: number
  propuestas: number
  clientes: number
}

export interface ActividadIA {
  id: string
  tipo: "conversacion" | "analisis" | "requerimiento" | "propuesta"
  descripcion: string
  timestamp: string
  clienteNombre?: string
}

export interface EtapaEmbudo {
  nombre: string
  cantidad: number
  porcentaje: number
  color: string
}
