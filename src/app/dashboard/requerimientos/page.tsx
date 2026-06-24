"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Building2, ChevronRight, FileText, SlidersHorizontal } from "lucide-react"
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
import { getRequerimientos } from "@/lib/api"
import { estadoRequerimientoConfig, formatRelativo } from "@/lib/utils"
import type { Requerimiento } from "@/lib/types"

export default function RequerimientosPage() {
  const [reqs, setReqs] = useState<Requerimiento[]>([])
  const [loading, setLoading] = useState(true)
  const [estado, setEstado] = useState("todos")

  useEffect(() => {
    setLoading(true)
    getRequerimientos({
      estado: estado !== "todos" ? estado : undefined,
    }).then((data) => {
      setReqs(data)
      setLoading(false)
    })
  }, [estado])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Requerimientos</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Documentos generados a partir de conversaciones
          </p>
        </div>
        <Select value={estado} onValueChange={setEstado}>
          <SelectTrigger className="w-40">
            <SlidersHorizontal className="size-3.5 mr-1.5 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos</SelectItem>
            <SelectItem value="borrador">Borrador</SelectItem>
            <SelectItem value="revisado">Revisado</SelectItem>
            <SelectItem value="aprobado">Aprobado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="divide-y divide-border">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <Skeleton className="size-9 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-64" />
                  <Skeleton className="mt-1.5 h-3 w-40" />
                </div>
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            ))}
          </div>
        ) : reqs.length === 0 ? (
          <EmptyState icon={FileText} title="Sin requerimientos" description="No hay documentos con ese filtro." />
        ) : (
          <div className="divide-y divide-border">
            <div className="hidden sm:grid grid-cols-[1fr_200px_160px_40px] items-center gap-4 px-5 py-2.5 bg-muted/40">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Título</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Cliente</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Estado</span>
              <span />
            </div>
            {reqs.map((req) => {
              const cfg = estadoRequerimientoConfig[req.estado]
              const initials = req.clienteNombre.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase()
              return (
                <Link
                  key={req.id}
                  href={`/dashboard/requerimientos/${req.id}`}
                  className="group flex items-center gap-4 px-5 py-4 hover:bg-muted/40 transition-colors"
                >
                  <Avatar className="size-9 shrink-0">
                    <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground truncate">{req.titulo}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Building2 className="size-3 text-muted-foreground shrink-0" />
                      <p className="text-xs text-muted-foreground truncate">{req.clienteEmpresa}</p>
                      <span className="text-muted-foreground/40">·</span>
                      <p className="text-xs text-muted-foreground whitespace-nowrap">{formatRelativo(req.fechaCreacion)}</p>
                    </div>
                  </div>
                  <span className={`hidden sm:inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cfg.color}`}>
                    {cfg.label}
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
