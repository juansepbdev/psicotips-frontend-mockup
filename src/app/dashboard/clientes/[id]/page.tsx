"use client"

import { useEffect, useState } from "react"
import { use } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Building2,
  FileCheck,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  Tag,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { EmptyState } from "@/components/shared/EmptyState"
import { getClienteById, getConversaciones, getRequerimientos, getPropuestas } from "@/lib/api"
import {
  estadoClienteConfig,
  estadoConversacionConfig,
  estadoRequerimientoConfig,
  estadoPropuestaConfig,
  canalConfig,
  formatFecha,
  formatRelativo,
} from "@/lib/utils"
import type { Cliente, Conversacion, Requerimiento, Propuesta } from "@/lib/types"

export default function ClienteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [conversaciones, setConversaciones] = useState<Conversacion[]>([])
  const [requerimientos, setRequerimientos] = useState<Requerimiento[]>([])
  const [propuestas, setPropuestas] = useState<Propuesta[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getClienteById(id),
      getConversaciones({ clienteId: id }),
      getRequerimientos({ clienteId: id }),
      getPropuestas({ clienteId: id }),
    ]).then(([c, conv, req, prop]) => {
      setCliente(c)
      setConversaciones(conv)
      setRequerimientos(req)
      setPropuestas(prop)
      setLoading(false)
    })
  }, [id])

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-6 w-32" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="lg:col-span-2 h-64 rounded-xl" />
        </div>
      </div>
    )
  }

  if (!cliente) {
    return (
      <EmptyState title="Cliente no encontrado" description="El cliente que buscas no existe." />
    )
  }

  const estadoCfg = estadoClienteConfig[cliente.estado]
  const initials = cliente.nombre
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <div className="flex flex-col gap-6">
      {/* Back + header */}
      <div className="flex flex-col gap-3">
        <Link
          href="/dashboard/clientes"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
        >
          <ArrowLeft className="size-3.5" />
          Clientes
        </Link>
        <div className="flex items-start gap-4">
          <Avatar className="size-12 shrink-0">
            <AvatarFallback className="text-sm font-semibold">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold tracking-tight">{cliente.nombre}</h1>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${estadoCfg.color}`}
              >
                {estadoCfg.label}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Building2 className="size-3.5 text-muted-foreground shrink-0" />
              <p className="text-sm text-muted-foreground">{cliente.empresa}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Info card */}
        <Card>
          <CardHeader>
            <CardTitle>Información de contacto</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <Mail className="size-4 text-muted-foreground shrink-0" />
              <span className="text-sm text-foreground break-all">{cliente.email}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="size-4 text-muted-foreground shrink-0" />
              <span className="text-sm">{cliente.telefono}</span>
            </div>
            {cliente.sector && (
              <div className="flex items-center gap-2.5">
                <Tag className="size-4 text-muted-foreground shrink-0" />
                <span className="text-sm">{cliente.sector}</span>
              </div>
            )}
            <Separator />
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Canal</span>
                <span className="font-medium">{canalConfig[cliente.canal].label}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Registro</span>
                <span className="font-medium">{formatFecha(cliente.fechaRegistro)}</span>
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { label: "Conversaciones", val: cliente.conversaciones, icon: MessageSquare },
                { label: "Req.", val: cliente.requerimientos, icon: FileText },
                { label: "Propuestas", val: cliente.propuestas, icon: FileCheck },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-0.5 rounded-lg bg-muted/60 p-2">
                  <span className="text-xl font-bold text-foreground">{s.val}</span>
                  <span className="text-[10px] text-muted-foreground leading-tight">{s.label}</span>
                </div>
              ))}
            </div>
            {cliente.notas && (
              <>
                <Separator />
                <p className="text-xs text-muted-foreground leading-relaxed">{cliente.notas}</p>
              </>
            )}
          </CardContent>
        </Card>

        {/* History */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {/* Conversaciones */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Conversaciones</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/dashboard/conversaciones">Ver todas</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {conversaciones.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">Sin conversaciones</p>
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {conversaciones.map((conv) => {
                    const cfg = estadoConversacionConfig[conv.estado]
                    return (
                      <Link
                        key={conv.id}
                        href={`/dashboard/conversaciones/${conv.id}`}
                        className="flex items-center gap-3 py-3 hover:bg-muted/40 transition-colors -mx-3 px-3 rounded-lg"
                      >
                        <MessageSquare className="size-4 text-muted-foreground shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            Conversación del {formatFecha(conv.fechaInicio)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {conv.mensajes.length} mensajes
                          </p>
                        </div>
                        <span className={`text-xs font-semibold rounded-full px-2.5 py-0.5 ${cfg.color}`}>
                          {cfg.label}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Requerimientos */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Requerimientos</CardTitle>
            </CardHeader>
            <CardContent>
              {requerimientos.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">Sin requerimientos</p>
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {requerimientos.map((req) => {
                    const cfg = estadoRequerimientoConfig[req.estado]
                    return (
                      <Link
                        key={req.id}
                        href={`/dashboard/requerimientos/${req.id}`}
                        className="flex items-center gap-3 py-3 hover:bg-muted/40 transition-colors -mx-3 px-3 rounded-lg"
                      >
                        <FileText className="size-4 text-muted-foreground shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{req.titulo}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatRelativo(req.fechaCreacion)}
                          </p>
                        </div>
                        <span className={`text-xs font-semibold rounded-full px-2.5 py-0.5 ${cfg.color}`}>
                          {cfg.label}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Propuestas */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Propuestas</CardTitle>
            </CardHeader>
            <CardContent>
              {propuestas.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">Sin propuestas</p>
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {propuestas.map((prop) => {
                    const cfg = estadoPropuestaConfig[prop.estado]
                    return (
                      <Link
                        key={prop.id}
                        href={`/dashboard/propuestas/${prop.id}`}
                        className="flex items-center gap-3 py-3 hover:bg-muted/40 transition-colors -mx-3 px-3 rounded-lg"
                      >
                        <FileCheck className="size-4 text-muted-foreground shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{prop.titulo}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatRelativo(prop.fechaCreacion)}
                          </p>
                        </div>
                        <span className={`text-xs font-semibold rounded-full px-2.5 py-0.5 ${cfg.color}`}>
                          {cfg.label}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
