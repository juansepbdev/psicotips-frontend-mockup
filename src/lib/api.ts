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
  CategoriaConocimiento,
  EstadoCliente,
  EstadoConversacion,
  EstadoPropuesta,
} from "./types"
import {
  mockClientes,
  mockConversaciones,
  mockRequerimientos,
  mockPropuestas,
  mockArticulos,
  mockKPIs,
  mockGraficaMensual,
  mockActividadIA,
  mockEmbudo,
} from "./mock-data"

// ── Clientes ──────────────────────────────────────────────────────────────────

// TODO: conectar endpoint GET /api/clientes
export async function getClientes(filtros?: {
  estado?: EstadoCliente
  canal?: string
  busqueda?: string
}): Promise<Cliente[]> {
  await simulateDelay()
  let result = [...mockClientes]
  if (filtros?.estado) result = result.filter((c) => c.estado === filtros.estado)
  if (filtros?.canal) result = result.filter((c) => c.canal === filtros.canal)
  if (filtros?.busqueda) {
    const q = filtros.busqueda.toLowerCase()
    result = result.filter(
      (c) =>
        c.nombre.toLowerCase().includes(q) ||
        c.empresa.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    )
  }
  return result
}

// TODO: conectar endpoint GET /api/clientes/:id
export async function getClienteById(id: string): Promise<Cliente | null> {
  await simulateDelay()
  return mockClientes.find((c) => c.id === id) ?? null
}

// ── Conversaciones ────────────────────────────────────────────────────────────

// TODO: conectar endpoint GET /api/conversaciones
export async function getConversaciones(filtros?: {
  estado?: EstadoConversacion
  clienteId?: string
}): Promise<Conversacion[]> {
  await simulateDelay()
  let result = [...mockConversaciones]
  if (filtros?.estado) result = result.filter((c) => c.estado === filtros.estado)
  if (filtros?.clienteId) result = result.filter((c) => c.clienteId === filtros.clienteId)
  return result
}

// TODO: conectar endpoint GET /api/conversaciones/:id
export async function getConversacionById(id: string): Promise<Conversacion | null> {
  await simulateDelay()
  return mockConversaciones.find((c) => c.id === id) ?? null
}

// TODO: conectar endpoint POST /api/conversaciones/:id/mensaje
export async function enviarMensaje(
  conversacionId: string,
  contenido: string
): Promise<{ mensajeUsuario: unknown; respuestaIA: unknown }> {
  await simulateDelay(1200)
  return {
    mensajeUsuario: {
      id: `msg-${Date.now()}`,
      conversacionId,
      tipo: "usuario",
      contenido,
      timestamp: new Date().toISOString(),
    },
    respuestaIA: {
      id: `msg-${Date.now() + 1}`,
      conversacionId,
      tipo: "ia",
      contenido:
        "Gracias por compartir esa información. Con base en lo que me comentas, puedo identificar varias oportunidades de mejora. ¿Podrías contarme más sobre el impacto que esto tiene en tu operación diaria?",
      timestamp: new Date().toISOString(),
    },
  }
}

// ── Requerimientos ────────────────────────────────────────────────────────────

// TODO: conectar endpoint GET /api/requerimientos
export async function getRequerimientos(filtros?: {
  clienteId?: string
  estado?: string
}): Promise<Requerimiento[]> {
  await simulateDelay()
  let result = [...mockRequerimientos]
  if (filtros?.clienteId) result = result.filter((r) => r.clienteId === filtros.clienteId)
  if (filtros?.estado) result = result.filter((r) => r.estado === filtros.estado)
  return result
}

// TODO: conectar endpoint GET /api/requerimientos/:id
export async function getRequerimientoById(id: string): Promise<Requerimiento | null> {
  await simulateDelay()
  return mockRequerimientos.find((r) => r.id === id) ?? null
}

// ── Propuestas ────────────────────────────────────────────────────────────────

// TODO: conectar endpoint GET /api/propuestas
export async function getPropuestas(filtros?: {
  clienteId?: string
  estado?: EstadoPropuesta
}): Promise<Propuesta[]> {
  await simulateDelay()
  let result = [...mockPropuestas]
  if (filtros?.clienteId) result = result.filter((p) => p.clienteId === filtros.clienteId)
  if (filtros?.estado) result = result.filter((p) => p.estado === filtros.estado)
  return result
}

// TODO: conectar endpoint GET /api/propuestas/:id
export async function getPropuestaById(id: string): Promise<Propuesta | null> {
  await simulateDelay()
  return mockPropuestas.find((p) => p.id === id) ?? null
}

// TODO: conectar endpoint POST /api/requerimientos/:id/generar-propuesta
export async function generarPropuesta(requerimientoId: string): Promise<Propuesta | null> {
  await simulateDelay(2000)
  return mockPropuestas.find((p) => p.requerimientoId === requerimientoId) ?? null
}

// ── Base de conocimiento ──────────────────────────────────────────────────────

// TODO: conectar endpoint GET /api/conocimiento
export async function getArticulos(filtros?: {
  categoria?: CategoriaConocimiento
  busqueda?: string
}): Promise<ArticuloConocimiento[]> {
  await simulateDelay()
  let result = [...mockArticulos]
  if (filtros?.categoria) result = result.filter((a) => a.categoria === filtros.categoria)
  if (filtros?.busqueda) {
    const q = filtros.busqueda.toLowerCase()
    result = result.filter(
      (a) =>
        a.titulo.toLowerCase().includes(q) ||
        a.resumen.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
    )
  }
  return result
}

// TODO: conectar endpoint GET /api/conocimiento/:id
export async function getArticuloById(id: string): Promise<ArticuloConocimiento | null> {
  await simulateDelay()
  return mockArticulos.find((a) => a.id === id) ?? null
}

// ── Dashboard ─────────────────────────────────────────────────────────────────

// TODO: conectar endpoint GET /api/dashboard/kpis
export async function getKPIs(): Promise<MetricaKPI[]> {
  await simulateDelay()
  return mockKPIs
}

// TODO: conectar endpoint GET /api/dashboard/grafica-mensual
export async function getGraficaMensual(): Promise<PuntoGrafica[]> {
  await simulateDelay()
  return mockGraficaMensual
}

// TODO: conectar endpoint GET /api/dashboard/actividad-ia
export async function getActividadIA(limit = 5): Promise<ActividadIA[]> {
  await simulateDelay()
  return mockActividadIA.slice(0, limit)
}

// TODO: conectar endpoint GET /api/dashboard/embudo
export async function getEmbudo(): Promise<EtapaEmbudo[]> {
  await simulateDelay()
  return mockEmbudo
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function simulateDelay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
