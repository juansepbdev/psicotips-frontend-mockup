"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  Send,
  Target,
  User,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { enviarMensaje } from "@/lib/api"
import { mockConversaciones } from "@/lib/mock-data"
import type { Mensaje, CapturaConversacion } from "@/lib/types"
import { cn } from "@/lib/utils"

const conversacionInicial = mockConversaciones[0]

function TypingIndicator() {
  return (
    <div className="flex gap-3 max-w-[80%]">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Bot className="size-3.5" />
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-3">
        <div className="flex gap-1 items-center h-4">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-1.5 rounded-full bg-muted-foreground/50 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ChatPage() {
  const [mensajes, setMensajes] = useState<Mensaje[]>(
    conversacionInicial.mensajes.slice(0, 4)
  )
  const [captura, setCaptura] = useState<Partial<CapturaConversacion>>(
    conversacionInicial.captura ?? {}
  )
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [mensajes, typing])

  async function handleSend() {
    const texto = input.trim()
    if (!texto) return
    setInput("")
    setTyping(true)

    const result = await enviarMensaje(conversacionInicial.id, texto)
    const { mensajeUsuario, respuestaIA } = result as {
      mensajeUsuario: Mensaje
      respuestaIA: Mensaje
    }

    setMensajes((prev) => [...prev, mensajeUsuario])
    setTyping(false)
    setMensajes((prev) => [...prev, respuestaIA])

    // Simulate capture update
    setCaptura((prev) => ({
      ...prev,
      necesidades: [
        ...(prev.necesidades ?? []),
        texto.length > 40 ? texto.substring(0, 40) + "…" : texto,
      ].slice(-4),
    }))
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Chat area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-14 items-center gap-3 border-b border-border px-4 shrink-0">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-4" />
          </Link>
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <Zap className="size-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">Asistente CogniFlow</p>
            <p className="text-xs text-muted-foreground mt-0.5">Analizando tus necesidades</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-muted-foreground">En línea</span>
          </div>
        </header>

        {/* Messages */}
        <ScrollArea className="flex-1" viewportRef={scrollRef}>
          <div className="flex flex-col gap-4 p-5 pb-6">
            {mensajes.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-3",
                  msg.tipo === "usuario" ? "flex-row-reverse ml-auto max-w-[80%]" : "max-w-[85%]"
                )}
              >
                <div
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full",
                    msg.tipo === "ia"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {msg.tipo === "ia" ? (
                    <Bot className="size-3.5" />
                  ) : (
                    <User className="size-3.5" />
                  )}
                </div>
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    msg.tipo === "ia"
                      ? "bg-muted text-foreground rounded-tl-sm"
                      : "bg-primary text-primary-foreground rounded-tr-sm"
                  )}
                >
                  {msg.contenido}
                </div>
              </div>
            ))}
            {typing && <TypingIndicator />}
          </div>
        </ScrollArea>

        {/* Input */}
        <div className="border-t border-border p-4">
          <div className="flex items-end gap-2">
            <Textarea
              className="min-h-[44px] max-h-32 resize-none text-sm"
              placeholder="Escribe tu mensaje… (Enter para enviar)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <Button
              size="icon"
              className="shrink-0"
              onClick={handleSend}
              disabled={!input.trim() || typing}
            >
              <Send className="size-4" />
            </Button>
          </div>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            La IA está capturando tus necesidades en tiempo real
          </p>
        </div>
      </div>

      {/* Capture panel — hidden on mobile */}
      <aside className="hidden lg:flex lg:w-72 xl:w-80 flex-col border-l border-border bg-muted/30">
        <div className="flex h-14 items-center gap-2 border-b border-border px-5 shrink-0">
          <Bot className="size-4 text-primary" />
          <h2 className="text-sm font-semibold">Captura en tiempo real</h2>
        </div>
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-4 p-5">
            {/* Necesidades */}
            {(captura.necesidades?.length ?? 0) > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-2.5">
                  <CheckCircle2 className="size-3.5 text-primary" />
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Necesidades</h3>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {captura.necesidades!.map((item, i) => (
                    <li key={i} className="text-xs text-foreground/80 flex items-start gap-1.5">
                      <span className="mt-1 size-1.5 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(captura.necesidades?.length ?? 0) > 0 && <Separator />}

            {/* Objetivos */}
            {(captura.objetivos?.length ?? 0) > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-2.5">
                  <Target className="size-3.5 text-green-600 dark:text-green-400" />
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Objetivos</h3>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {captura.objetivos!.map((item, i) => (
                    <li key={i} className="text-xs text-foreground/80 flex items-start gap-1.5">
                      <span className="mt-1 size-1.5 rounded-full bg-green-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(captura.objetivos?.length ?? 0) > 0 && captura.alcance && <Separator />}

            {/* Alcance */}
            {captura.alcance && (
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Alcance preliminar</h3>
                <p className="text-xs text-foreground/80 leading-relaxed">{captura.alcance}</p>
              </section>
            )}

            {/* Expectativas */}
            {(captura.expectativas?.length ?? 0) > 0 && (
              <>
                <Separator />
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Expectativas</h3>
                  <ul className="flex flex-col gap-1.5">
                    {captura.expectativas!.map((item, i) => (
                      <li key={i} className="text-xs text-foreground/80 flex items-start gap-1.5">
                        <span className="mt-1 size-1.5 rounded-full bg-amber-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            )}

            {/* Empty state */}
            {Object.values(captura).every((v) => !v || (Array.isArray(v) && v.length === 0)) && (
              <div className="flex flex-col items-center gap-2 py-8 text-center">
                <Bot className="size-8 text-muted-foreground/30" />
                <p className="text-xs text-muted-foreground">
                  La información se capturará aquí mientras conversas
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </aside>
    </div>
  )
}
