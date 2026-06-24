"use client"

import { useEffect, useState } from "react"
import { use } from "react"
import Link from "next/link"
import { ArrowLeft, BookOpen, CheckCircle2, MinusCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/shared/EmptyState"
import { getPropuestaById } from "@/lib/api"
import {
  estadoPropuestaConfig,
  formatFecha,
  formatPrecio,
} from "@/lib/utils"
import type { Propuesta } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function PropuestaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [prop, setProp] = useState<Propuesta | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPropuestaById(id).then((data) => {
      setProp(data)
      setLoading(false)
    })
  }, [id])

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-8 w-full max-w-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    )
  }

  if (!prop) {
    return <EmptyState title="Propuesta no encontrada" />
  }

  const estadoCfg = estadoPropuestaConfig[prop.estado]

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/dashboard/propuestas"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
      >
        <ArrowLeft className="size-3.5" />
        Propuestas
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-bold tracking-tight">{prop.titulo}</h1>
            <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", estadoCfg.color)}>
              {estadoCfg.label}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            {prop.clienteNombre} — {prop.clienteEmpresa} · Creada el {formatFecha(prop.fechaCreacion)}
          </p>
        </div>
        {prop.estado === "borrador" && (
          <Button size="sm" className="shrink-0">
            <Send className="size-4" />
            Enviar propuesta
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Resumen ejecutivo + lineamientos */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Resumen ejecutivo</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{prop.resumenEjecutivo}</p>
            </CardContent>
          </Card>

          {/* Alcance & Exclusiones */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Alcance incluido</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2">
                  {prop.alcance.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="size-3.5 mt-0.5 shrink-0 text-green-600 dark:text-green-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Exclusiones</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2">
                  {prop.exclusiones.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <MinusCircle className="size-3.5 mt-0.5 shrink-0 text-muted-foreground" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Metodología */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Metodología de implementación</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="flex flex-col gap-2">
                {prop.metodologia.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Lineamientos */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="size-4 text-muted-foreground" />
                <CardTitle className="text-sm">Lineamientos corporativos aplicados</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2">
                {prop.lineamientosAplicados.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="size-3.5 mt-0.5 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Items + total */}
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Desglose de costos</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {prop.items.map((item, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-snug">{item.nombre}</p>
                    <p className="text-sm font-semibold whitespace-nowrap shrink-0">
                      {formatPrecio(item.precio * item.cantidad)}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.descripcion}</p>
                  {i < prop.items.length - 1 && <Separator className="mt-1" />}
                </div>
              ))}
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-base font-bold">Total estimado</span>
                <span className="text-lg font-bold text-primary">
                  {formatPrecio(prop.totalEstimado)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Validez: {prop.validezDias} días calendario desde el envío
              </p>
            </CardContent>
          </Card>

          {/* Meta */}
          <Card>
            <CardContent className="pt-5">
              <dl className="flex flex-col gap-2">
                {[
                  { label: "Cliente", value: prop.clienteNombre },
                  { label: "Empresa", value: prop.clienteEmpresa },
                  { label: "Creación", value: formatFecha(prop.fechaCreacion) },
                  ...(prop.fechaEnvio
                    ? [{ label: "Envío", value: formatFecha(prop.fechaEnvio) }]
                    : []),
                  { label: "Estado", value: estadoCfg.label },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between gap-2 text-sm">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="font-medium text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
