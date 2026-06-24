"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Building2, ChevronRight, FileCheck, SlidersHorizontal } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { EmptyState } from "@/components/shared/EmptyState"
import { getPropuestas } from "@/lib/api"
import {
  estadoPropuestaConfig,
  formatRelativo,
  formatPrecio,
} from "@/lib/utils"
import type { EstadoPropuesta, Propuesta } from "@/lib/types"

export default function PropuestasPage() {
  const [propuestas, setPropuestas] = useState<Propuesta[]>([])
  const [loading, setLoading] = useState(true)
  const [estado, setEstado] = useState("todos")

  useEffect(() => {
    setLoading(true)
    getPropuestas({
      estado: estado !== "todos" ? (estado as EstadoPropuesta) : undefined,
    }).then((data) => {
      setPropuestas(data)
      setLoading(false)
    })
  }, [estado])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Propuestas</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Propuestas comerciales generadas con IA
          </p>
        </div>
        <Select value={estado} onValueChange={setEstado}>
          <SelectTrigger className="w-40">
            <SlidersHorizontal className="size-3.5 mr-1.5 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todas</SelectItem>
            <SelectItem value="borrador">Borrador</SelectItem>
            <SelectItem value="enviada">Enviada</SelectItem>
            <SelectItem value="aceptada">Aceptada</SelectItem>
            <SelectItem value="rechazada">Rechazada</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="divide-y divide-border">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <Skeleton className="size-9 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-72" />
                  <Skeleton className="mt-1.5 h-3 w-44" />
                </div>
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
        ) : propuestas.length === 0 ? (
          <EmptyState icon={FileCheck} title="Sin propuestas" description="No hay propuestas con ese filtro." />
        ) : (
          <div className="divide-y divide-border">
            <div className="hidden sm:grid grid-cols-[1fr_200px_160px_140px_40px] items-center gap-4 px-5 py-2.5 bg-muted/40">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Propuesta</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Cliente</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Estado</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Total</span>
              <span />
            </div>
            {propuestas.map((prop) => {
              const cfg = estadoPropuestaConfig[prop.estado]
              const initials = prop.clienteNombre.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase()
              return (
                <Link
                  key={prop.id}
                  href={`/dashboard/propuestas/${prop.id}`}
                  className="group flex items-center gap-4 px-5 py-4 hover:bg-muted/40 transition-colors"
                >
                  <Avatar className="size-9 shrink-0">
                    <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground truncate">{prop.titulo}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Building2 className="size-3 text-muted-foreground shrink-0" />
                      <p className="text-xs text-muted-foreground truncate">{prop.clienteEmpresa}</p>
                      <span className="text-muted-foreground/40">·</span>
                      <p className="text-xs text-muted-foreground whitespace-nowrap">{formatRelativo(prop.fechaCreacion)}</p>
                    </div>
                  </div>
                  <span className={`hidden sm:inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cfg.color}`}>
                    {cfg.label}
                  </span>
                  <span className="hidden sm:block text-sm font-semibold text-foreground whitespace-nowrap">
                    {formatPrecio(prop.totalEstimado)}
                  </span>
                  <ChevronRight className="size-4 text-muted-foreground group-hover:text-foreground shrink-0" />
                </Link>
              )
            })}
          </div>
        )}
      </Card>
    </div>
  )
}
