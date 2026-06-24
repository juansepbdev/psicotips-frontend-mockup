"use client"

import { useEffect, useState } from "react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import {
  Activity,
  Bot,
  FileCheck,
  FileText,
  MessageSquare,
  TrendingUp,
  Users,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { StatsCard, StatsCardSkeleton } from "@/components/shared/StatsCard"
import {
  getKPIs,
  getGraficaMensual,
  getActividadIA,
  getEmbudo,
} from "@/lib/api"
import { formatRelativo } from "@/lib/utils"
import type { MetricaKPI, PuntoGrafica, ActividadIA, EtapaEmbudo } from "@/lib/types"

const actividadIconos: Record<ActividadIA["tipo"], React.ElementType> = {
  conversacion: MessageSquare,
  analisis: Bot,
  requerimiento: FileText,
  propuesta: FileCheck,
}

const actividadColores: Record<ActividadIA["tipo"], string> = {
  conversacion: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  analisis: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
  requerimiento: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
  propuesta: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
}

export default function DashboardPage() {
  const [kpis, setKpis] = useState<MetricaKPI[]>([])
  const [grafica, setGrafica] = useState<PuntoGrafica[]>([])
  const [actividad, setActividad] = useState<ActividadIA[]>([])
  const [embudo, setEmbudo] = useState<EtapaEmbudo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getKPIs(), getGraficaMensual(), getActividadIA(), getEmbudo()]).then(
      ([k, g, a, e]) => {
        setKpis(k)
        setGrafica(g)
        setActividad(a)
        setEmbudo(e)
        setLoading(false)
      }
    )
  }, [])

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Resumen</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Panorama general de la operación comercial
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <StatsCardSkeleton key={i} />)
          : kpis.map((k) => <StatsCard key={k.id} metrica={k} />)}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Evolución mensual */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="size-4 text-muted-foreground" />
              <CardTitle className="text-sm font-semibold">Evolución mensual</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-52 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={210}>
                <AreaChart data={grafica} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradConv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradReq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-chart-3)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--color-chart-3)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis
                    dataKey="mes"
                    tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "0.75rem",
                      fontSize: 12,
                    }}
                  />
                  <Legend
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="conversaciones"
                    name="Conversaciones"
                    stroke="var(--color-chart-1)"
                    fill="url(#gradConv)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="requerimientos"
                    name="Requerimientos"
                    stroke="var(--color-chart-3)"
                    fill="url(#gradReq)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="propuestas"
                    name="Propuestas"
                    stroke="var(--color-chart-5)"
                    fill="none"
                    strokeWidth={2}
                    strokeDasharray="4 2"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Embudo */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Activity className="size-4 text-muted-foreground" />
              <CardTitle className="text-sm font-semibold">Embudo de oportunidades</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex flex-col gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-9 w-full" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {embudo.map((etapa) => (
                  <div key={etapa.nombre} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">{etapa.nombre}</span>
                      <span className="text-muted-foreground">{etapa.cantidad}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${etapa.porcentaje}%`,
                          backgroundColor: etapa.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Activity */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Bot className="size-4 text-muted-foreground" />
            <CardTitle className="text-sm font-semibold">Actividad reciente de la IA</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex flex-col divide-y divide-border">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-start gap-3 py-3">
                  <Skeleton className="size-8 rounded-lg shrink-0" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="mt-1.5 h-3 w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-border">
              {actividad.map((item) => {
                const Icon = actividadIconos[item.tipo]
                const colorClass = actividadColores[item.tipo]
                return (
                  <div key={item.id} className="flex items-start gap-3 py-3">
                    <div
                      className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${colorClass}`}
                    >
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-foreground leading-snug">{item.descripcion}</p>
                      <div className="mt-0.5 flex items-center gap-2">
                        {item.clienteNombre && (
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                            <Users className="size-2.5 mr-1" />
                            {item.clienteNombre}
                          </Badge>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {formatRelativo(item.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
