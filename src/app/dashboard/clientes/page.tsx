"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Building2, ChevronRight, Search, SlidersHorizontal, UserPlus, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { EmptyState } from "@/components/shared/EmptyState"
import { getClientes } from "@/lib/api"
import {
  estadoClienteConfig,
  canalConfig,
  formatFechaCorta,
} from "@/lib/utils"
import type { Cliente, EstadoCliente } from "@/lib/types"

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [busqueda, setBusqueda] = useState("")
  const [estado, setEstado] = useState<string>("todos")

  useEffect(() => {
    setLoading(true)
    getClientes({
      busqueda: busqueda || undefined,
      estado: estado !== "todos" ? (estado as EstadoCliente) : undefined,
    }).then((data) => {
      setClientes(data)
      setLoading(false)
    })
  }, [busqueda, estado])

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Clientes</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {clientes.length} cliente{clientes.length !== 1 ? "s" : ""} registrados
          </p>
        </div>
        <Button size="sm" className="w-fit">
          <UserPlus className="size-4" />
          Nuevo cliente
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Buscar por nombre, empresa o email…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={estado} onValueChange={setEstado}>
            <SelectTrigger className="w-40">
              <SlidersHorizontal className="size-3.5 mr-1.5 text-muted-foreground" />
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los estados</SelectItem>
              <SelectItem value="activo">Activo</SelectItem>
              <SelectItem value="prospecto">Prospecto</SelectItem>
              <SelectItem value="inactivo">Inactivo</SelectItem>
              <SelectItem value="archivado">Archivado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table card */}
      <Card className="overflow-hidden">
        {loading ? (
          <div className="divide-y divide-border">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <Skeleton className="size-9 rounded-full shrink-0" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="mt-1.5 h-3 w-52" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="size-5 rounded" />
              </div>
            ))}
          </div>
        ) : clientes.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No se encontraron clientes"
            description="Prueba con otros filtros o agrega un nuevo cliente."
          />
        ) : (
          <div className="divide-y divide-border">
            {/* Header */}
            <div className="hidden sm:grid grid-cols-[1fr_140px_120px_100px_40px] items-center gap-4 px-5 py-2.5 bg-muted/40">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Cliente</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Estado</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Canal</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Registro</span>
              <span />
            </div>
            {clientes.map((cliente) => {
              const estadoCfg = estadoClienteConfig[cliente.estado]
              const initials = cliente.nombre
                .split(" ")
                .slice(0, 2)
                .map((n) => n[0])
                .join("")
                .toUpperCase()
              return (
                <Link
                  key={cliente.id}
                  href={`/dashboard/clientes/${cliente.id}`}
                  className="group flex items-center gap-4 px-5 py-3.5 hover:bg-muted/40 transition-colors"
                >
                  <Avatar className="size-9 shrink-0">
                    <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground truncate">{cliente.nombre}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Building2 className="size-3 text-muted-foreground shrink-0" />
                      <p className="text-xs text-muted-foreground truncate">{cliente.empresa}</p>
                    </div>
                  </div>
                  <span
                    className={`hidden sm:inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${estadoCfg.color}`}
                  >
                    {estadoCfg.label}
                  </span>
                  <span className="hidden sm:block text-xs text-muted-foreground whitespace-nowrap">
                    {canalConfig[cliente.canal].label}
                  </span>
                  <span className="hidden sm:block text-xs text-muted-foreground whitespace-nowrap">
                    {formatFechaCorta(cliente.fechaRegistro)}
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
