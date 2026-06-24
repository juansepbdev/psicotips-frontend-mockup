import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import type {
  EstadoCliente,
  EstadoConversacion,
  EstadoRequerimiento,
  EstadoPropuesta,
  CategoriaConocimiento,
  PrioridadItem,
  CanalOrigen,
} from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatFecha(dateStr: string) {
  return format(new Date(dateStr), "d 'de' MMMM, yyyy", { locale: es })
}

export function formatFechaCorta(dateStr: string) {
  return format(new Date(dateStr), "dd/MM/yyyy", { locale: es })
}

export function formatRelativo(dateStr: string) {
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true, locale: es })
}

export function formatPrecio(valor: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valor)
}

export const estadoClienteConfig: Record<
  EstadoCliente,
  { label: string; color: string }
> = {
  activo: { label: "Activo", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
  inactivo: { label: "Inactivo", color: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  prospecto: { label: "Prospecto", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  archivado: { label: "Archivado", color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
}

export const estadoConversacionConfig: Record<
  EstadoConversacion,
  { label: string; color: string }
> = {
  en_curso: { label: "En curso", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  completada: { label: "Completada", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  analizada: { label: "Analizada", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
}

export const estadoRequerimientoConfig: Record<
  EstadoRequerimiento,
  { label: string; color: string }
> = {
  borrador: { label: "Borrador", color: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  revisado: { label: "Revisado", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  aprobado: { label: "Aprobado", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
}

export const estadoPropuestaConfig: Record<
  EstadoPropuesta,
  { label: string; color: string }
> = {
  borrador: { label: "Borrador", color: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  enviada: { label: "Enviada", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  aceptada: { label: "Aceptada", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
  rechazada: { label: "Rechazada", color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
}

export const categoriaConocimientoConfig: Record<
  CategoriaConocimiento,
  { label: string; color: string; icon: string }
> = {
  servicios: { label: "Servicios", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400", icon: "Briefcase" },
  metodologias: { label: "Metodologías", color: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400", icon: "GitBranch" },
  casos_exito: { label: "Casos de éxito", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", icon: "Trophy" },
  lineamientos: { label: "Lineamientos", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", icon: "BookOpen" },
  buenas_practicas: { label: "Buenas prácticas", color: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400", icon: "Star" },
}

export const prioridadConfig: Record<PrioridadItem, { label: string; color: string }> = {
  alta: { label: "Alta", color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
  media: { label: "Media", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  baja: { label: "Baja", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
}

export const canalConfig: Record<CanalOrigen, { label: string }> = {
  web: { label: "Web" },
  whatsapp: { label: "WhatsApp" },
  email: { label: "Email" },
  referido: { label: "Referido" },
  llamada: { label: "Llamada" },
}
