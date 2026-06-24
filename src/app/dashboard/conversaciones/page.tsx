"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Building2, ChevronRight, MessageSquare, SlidersHorizontal } from "lucide-react"
import { Card } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { EmptyState } from "@/components/shared/EmptyState"
import { getConversaciones } from "@/lib/api"
import { estadoConversacionConfig, formatRelativo } from "@/lib/utils"
import type { Conversacion, EstadoConversacion } from "@/lib/types"

export default function ConversacionesPage() {
  const [conversaciones, setConversaciones] = useState<Conversacion[]>([])
  const [loading, setLoading] = useState(true)
  const [estado, setEstado] = useState<string>("todos")

  useEffect(() => {
    setLoading(true)
    getConversaciones({
      estado: estado !== "todos" ? (estado as EstadoConversacion) : undefined,
    }).then((data) => {
      setConversaciones(data)
      setLoading(false)
    })
  }, [estado])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Conversaciones</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {conversaciones.length} conversación{conversaciones.length !== 1 ? "es" : ""}
          </p>
        </div>
        <Select value={estado} onValueChange={setEstado}>
          <SelectTrigger className="w-44">
            <SlidersHorizontal className="size-3.5 mr-1.5 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos los estados</SelectItem>
            <SelectItem value="en_curso">En curso</SelectItem>
            <SelectItem value="completada">Completada</SelectItem>
            <SelectItem value="analizada">Analizada</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="divide-y divide-border">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <Skeleton className="size-9 rounded-full shrink-0" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="mt-1.5 h-3 w-48" />
                </div>
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            ))}
          </div>
        ) : conversaciones.length === 0 ? (
          <EmptyState
            icon={MessageSquare}
            title="Sin conversaciones"
            description="No hay conversaciones con el filtro seleccionado."
          />
        ) : (
          <div className="divide-y divide-border">
            {/* Header */}
            <div className="hidden sm:grid grid-cols-[1fr_160px_120px_120px_40px] items-center gap-4 px-5 py-2.5 bg-muted/40">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Cliente</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Estado</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Mensajes</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Inicio</span>
              <span />
            </div>
            {conversaciones.map((conv) => {
              const estadoCfg = estadoConversacionConfig[conv.estado]
              const initials = conv.clienteNombre
                .split(" ")
                .slice(0, 2)
                .map((n) => n[0])
                .join("")
                .toUpperCase()
              return (
                <Link
                  key={conv.id}
                  href={`/dashboard/conversaciones/${conv.id}`}
                  className="group flex items-center gap-4 px-5 py-4 hover:bg-muted/40 transition-colors"
                >
                  <Avatar className="size-9 shrink-0">
                    <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground truncate">{conv.clienteNombre}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Building2 className="size-3 text-muted-foreground shrink-0" />
                      <p className="text-xs text-muted-foreground truncate">{conv.clienteEmpresa}</p>
                    </div>
                  </div>
                  <span
                    className={`hidden sm:inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${estadoCfg.color}`}
                  >
                    {estadoCfg.label}
                  </span>
                  <span className="hidden sm:block text-xs text-muted-foreground">
                    {conv.mensajes.length} mensajes
                  </span>
                  <span className="hidden sm:block text-xs text-muted-foreground whitespace-nowrap">
                    {formatRelativo(conv.fechaInicio)}
                  </span>
                  <ChevronRight className="size-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                </Link>
              )
            })}
          </div>
        )}
      </Card>
    </div>
  )
}
