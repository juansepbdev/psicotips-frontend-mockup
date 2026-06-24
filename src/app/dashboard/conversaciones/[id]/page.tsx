"use client"

import { useEffect, useState } from "react"
import { use } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  FileText,
  Lightbulb,
  List,
  Target,
  User,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/EmptyState"
import { getConversacionById } from "@/lib/api"
import { estadoConversacionConfig, formatRelativo } from "@/lib/utils"
import type { Conversacion } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function ConversacionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [conv, setConv] = useState<Conversacion | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getConversacionById(id).then((data) => {
      setConv(data)
      setLoading(false)
    })
  }, [id])

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-9 w-72" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-96 rounded-xl" />
        </div>
      </div>
    )
  }

  if (!conv) {
    return <EmptyState title="Conversación no encontrada" />
  }

  const estadoCfg = estadoConversacionConfig[conv.estado]

  return (
    <div className="flex flex-col gap-6">
      {/* Back */}
      <Link
        href="/dashboard/conversaciones"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
      >
        <ArrowLeft className="size-3.5" />
        Conversaciones
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-bold tracking-tight">{conv.clienteNombre}</h1>
            <span
              className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
                estadoCfg.color
              )}
            >
              {estadoCfg.label}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            {conv.clienteEmpresa} · {formatRelativo(conv.fechaInicio)}
          </p>
        </div>
        {conv.estado !== "en_curso" && (
          <Button size="sm" asChild>
            <Link href={`/dashboard/requerimientos`}>
              <FileText className="size-4" />
              Ver requerimientos
            </Link>
          </Button>
        )}
      </div>

      <Tabs defaultValue="transcript" className="flex flex-col gap-4">
        <TabsList className="w-fit">
          <TabsTrigger value="transcript">Transcripción</TabsTrigger>
          {conv.captura && <TabsTrigger value="captura">Captura</TabsTrigger>}
          {conv.analisis && <TabsTrigger value="analisis">Análisis IA</TabsTrigger>}
        </TabsList>

        {/* Transcript */}
        <TabsContent value="transcript">
          <Card>
            <ScrollArea className="h-[480px]">
              <div className="flex flex-col gap-4 p-5">
                {conv.mensajes.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex gap-3 max-w-[85%]",
                      msg.tipo === "usuario" ? "ml-auto flex-row-reverse" : ""
                    )}
                  >
                    {/* Avatar */}
                    <div
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                        msg.tipo === "ia"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {msg.tipo === "ia" ? <Bot className="size-3.5" /> : <User className="size-3.5" />}
                    </div>
                    {/* Bubble */}
                    <div
                      className={cn(
                        "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                        msg.tipo === "ia"
                          ? "bg-muted text-foreground rounded-tl-sm"
                          : "bg-primary text-primary-foreground rounded-tr-sm"
                      )}
                    >
                      <p>{msg.contenido}</p>
                      <p
                        className={cn(
                          "mt-1 text-[10px]",
                          msg.tipo === "ia" ? "text-muted-foreground" : "text-primary-foreground/70"
                        )}
                      >
                        {formatRelativo(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </TabsContent>

        {/* Captura */}
        {conv.captura && (
          <TabsContent value="captura">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { title: "Necesidades detectadas", items: conv.captura.necesidades, icon: List },
                { title: "Objetivos", items: conv.captura.objetivos, icon: Target },
                { title: "Expectativas", items: conv.captura.expectativas, icon: Lightbulb },
              ].map((section) => (
                <Card key={section.title}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <section.icon className="size-4 text-muted-foreground" />
                      <CardTitle className="text-sm">{section.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="size-3.5 mt-0.5 shrink-0 text-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Alcance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{conv.captura.alcance}</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}

        {/* Análisis IA */}
        {conv.analisis && (
          <TabsContent value="analisis">
            <div className="flex flex-col gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Bot className="size-4 text-primary" />
                    <CardTitle className="text-sm">Resumen ejecutivo del análisis</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {conv.analisis.resumen}
                  </p>
                </CardContent>
              </Card>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  { title: "Necesidades reales", items: conv.analisis.necesidadesReales, color: "text-blue-600 dark:text-blue-400" },
                  { title: "Requerimientos identificados", items: conv.analisis.requerimientos, color: "text-indigo-600 dark:text-indigo-400" },
                  { title: "Prioridades", items: conv.analisis.prioridades, color: "text-amber-600 dark:text-amber-400" },
                  { title: "Oportunidades detectadas", items: conv.analisis.oportunidades, color: "text-green-600 dark:text-green-400" },
                ].map((section) => (
                  <Card key={section.title}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-2">
                        {section.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className={cn("mt-0.5 size-1.5 rounded-full shrink-0 mt-1.5 bg-current", section.color)} />
                            <span className="text-foreground/80">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
