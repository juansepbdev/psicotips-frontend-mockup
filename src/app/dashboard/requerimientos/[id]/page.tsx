"use client"

import { useEffect, useState } from "react"
import { use } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  FileCheck,
  Loader2,
  Target,
  Layers,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { EmptyState } from "@/components/shared/EmptyState"
import { getRequerimientoById, generarPropuesta } from "@/lib/api"
import {
  estadoRequerimientoConfig,
  prioridadConfig,
  formatFecha,
} from "@/lib/utils"
import type { Requerimiento } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function RequerimientoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [req, setReq] = useState<Requerimiento | null>(null)
  const [loading, setLoading] = useState(true)
  const [generando, setGenerando] = useState(false)
  const [generado, setGenerado] = useState(false)

  useEffect(() => {
    getRequerimientoById(id).then((data) => {
      setReq(data)
      setLoading(false)
    })
  }, [id])

  async function handleGenerarPropuesta() {
    if (!req) return
    setGenerando(true)
    await generarPropuesta(req.id)
    setGenerando(false)
    setGenerado(true)
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-8 w-96" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    )
  }

  if (!req) {
    return <EmptyState title="Requerimiento no encontrado" />
  }

  const estadoCfg = estadoRequerimientoConfig[req.estado]

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/dashboard/requerimientos"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
      >
        <ArrowLeft className="size-3.5" />
        Requerimientos
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-bold tracking-tight">{req.titulo}</h1>
            <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", estadoCfg.color)}>
              {estadoCfg.label}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            {req.clienteNombre} — {req.clienteEmpresa} · Creado el {formatFecha(req.fechaCreacion)}
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm">
            <Edit3 className="size-4" />
            Editar
          </Button>
          {generado ? (
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/propuestas">
                <FileCheck className="size-4 text-green-600" />
                Ver propuesta
              </Link>
            </Button>
          ) : (
            <Button size="sm" onClick={handleGenerarPropuesta} disabled={generando}>
              {generando ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <FileCheck className="size-4" />
              )}
              {generando ? "Generando…" : "Generar propuesta"}
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Necesidades */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-muted-foreground" />
              <CardTitle className="text-sm">Necesidades identificadas</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {req.necesidades.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="size-3.5 mt-0.5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Objetivos */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Target className="size-4 text-muted-foreground" />
              <CardTitle className="text-sm">Objetivos del proyecto</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {req.objetivos.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="size-3.5 mt-0.5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Alcance */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Alcance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">{req.alcance}</p>
          </CardContent>
        </Card>

        {/* Prioridades */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Prioridades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              {req.prioridades.map((p, i) => {
                const pCfg = prioridadConfig[p.nivel]
                return (
                  <div key={i} className="flex items-center justify-between gap-3">
                    <span className="text-sm">{p.item}</span>
                    <span className={cn("shrink-0 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold", pCfg.color)}>
                      {pCfg.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Restricciones */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="size-4 text-muted-foreground" />
              <CardTitle className="text-sm">Restricciones</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {req.restricciones.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 size-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
