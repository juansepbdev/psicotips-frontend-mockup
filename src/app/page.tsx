import Link from "next/link"
import {
  ArrowRight,
  Bot,
  Brain,
  CheckCircle2,
  ChevronRight,
  FileCheck,
  FileText,
  MessageSquare,
  Rocket,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const beneficiosEmpresa = [
  {
    icon: TrendingUp,
    titulo: "Ciclos de venta más cortos",
    descripcion:
      "Automatiza la captura de requerimientos y generación de propuestas, reduciendo hasta un 60% el tiempo del ciclo comercial.",
  },
  {
    icon: Brain,
    titulo: "Requerimientos estructurados con IA",
    descripcion:
      "La IA extrae necesidades, objetivos, alcance y prioridades de cada conversación y los convierte en documentos formales.",
  },
  {
    icon: Shield,
    titulo: "Propuestas alineadas a lineamientos",
    descripcion:
      "Cada propuesta se genera siguiendo tu base de conocimiento empresarial: precios, metodologías y buenas prácticas.",
  },
  {
    icon: Target,
    titulo: "Visibilidad total del pipeline",
    descripcion:
      "Panel de control con métricas en tiempo real: conversaciones, requerimientos, propuestas y tasa de cierre.",
  },
]

const beneficiosClientes = [
  {
    icon: MessageSquare,
    titulo: "Conversación natural",
    descripcion: "Interactúan con un asistente IA que entiende su negocio y les hace las preguntas correctas.",
  },
  {
    icon: CheckCircle2,
    titulo: "Requerimientos claros",
    descripcion:
      "Reciben un documento estructurado que refleja exactamente lo que conversaron, sin malentendidos.",
  },
  {
    icon: FileCheck,
    titulo: "Propuestas personalizadas",
    descripcion: "Obtienen propuestas comerciales adaptadas a sus necesidades reales, no plantillas genéricas.",
  },
  {
    icon: Rocket,
    titulo: "Respuesta más rápida",
    descripcion: "Reducimos el tiempo de respuesta de días a horas gracias a la automatización con IA.",
  },
]

const pasos = [
  {
    num: 1,
    titulo: "El cliente inicia la conversación",
    descripcion: "A través del chat de IA, el prospecto describe su negocio, problemas y objetivos de forma natural.",
    icon: MessageSquare,
  },
  {
    num: 2,
    titulo: "La IA captura y analiza",
    descripcion: "El modelo extrae necesidades, objetivos, alcance, expectativas y oportunidades en tiempo real.",
    icon: Brain,
  },
  {
    num: 3,
    titulo: "Se genera el requerimiento",
    descripcion: "La IA crea automáticamente un documento de requerimientos estructurado y priorizado.",
    icon: FileText,
  },
  {
    num: 4,
    titulo: "La IA elabora la propuesta",
    descripcion: "Usando la base de conocimiento empresarial, genera una propuesta comercial alineada a tus lineamientos.",
    icon: FileCheck,
  },
  {
    num: 5,
    titulo: "El equipo revisa y envía",
    descripcion: "Tu equipo comercial revisa, ajusta si es necesario y envía la propuesta lista para cerrar.",
    icon: Sparkles,
  },
]

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-background/95 backdrop-blur px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <Zap className="size-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight">CogniFlow</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#beneficios" className="hover:text-foreground transition-colors">Beneficios</a>
          <a href="#como-funciona" className="hover:text-foreground transition-colors">Cómo funciona</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">Panel</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/chat">
              Probar gratis
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 size-[600px] rounded-full bg-primary/5 blur-3xl" />
          </div>
          <div className="mx-auto max-w-5xl px-5 md:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <Sparkles className="size-3.5" />
              Automatización comercial impulsada por IA
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
              Convierte conversaciones en{" "}
              <span className="text-primary">propuestas comerciales</span>{" "}
              en minutos
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              CogniFlow usa inteligencia artificial para escuchar a tus prospectos, estructurar sus requerimientos y generar propuestas alineadas a los lineamientos de tu empresa, de forma automática.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button size="lg" asChild className="min-w-44">
                <Link href="/chat">
                  <Bot className="size-5" />
                  Iniciar conversación
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="min-w-44">
                <Link href="/dashboard">
                  Ver el panel
                  <ChevronRight className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              {[
                { icon: Users, label: "7+ clientes activos" },
                { icon: MessageSquare, label: "12+ conversaciones" },
                { icon: FileCheck, label: "3+ propuestas generadas" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <item.icon className="size-4 text-primary" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits — empresa */}
        <section id="beneficios" className="py-20 bg-muted/30">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Para tu empresa</h2>
              <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
                Escala tu operación comercial sin escalar los costos operativos.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {beneficiosEmpresa.map((b) => (
                <Card key={b.titulo} className="border-border/60 hover:border-primary/30 hover:shadow-md transition-all">
                  <CardContent className="p-6">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 mb-4">
                      <b.icon className="size-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{b.titulo}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{b.descripcion}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits — clientes */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Para tus clientes</h2>
              <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
                Una experiencia de compra que genera confianza desde el primer contacto.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {beneficiosClientes.map((b) => (
                <div
                  key={b.titulo}
                  className="flex flex-col gap-3 rounded-xl p-6 bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="flex size-9 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                    <b.icon className="size-4 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="font-semibold text-foreground">{b.titulo}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="como-funciona" className="py-20 bg-muted/30">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold tracking-tight">Cómo funciona</h2>
              <p className="mt-3 text-muted-foreground">
                Cinco pasos desde la primera conversación hasta la propuesta en manos del cliente.
              </p>
            </div>
            <div className="relative flex flex-col gap-0">
              {pasos.map((paso, i) => (
                <div key={paso.num} className="flex gap-5 relative">
                  {i < pasos.length - 1 && (
                    <div className="absolute left-5 top-14 bottom-0 w-px bg-border" />
                  )}
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold z-10">
                    {paso.num}
                  </div>
                  <div className="pb-10 pt-1 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <paso.icon className="size-4 text-primary" />
                      <h3 className="font-semibold text-foreground">{paso.titulo}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{paso.descripcion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-5 md:px-8 text-center">
            <div className="rounded-2xl bg-primary p-10 md:p-14">
              <Zap className="size-10 text-primary-foreground mx-auto mb-4 opacity-90" />
              <h2 className="text-3xl font-bold text-primary-foreground">
                Empieza a automatizar tu proceso comercial hoy
              </h2>
              <p className="mt-4 text-primary-foreground/80 max-w-md mx-auto">
                Prueba la experiencia del chat con IA y descubre cómo CogniFlow transforma conversaciones en oportunidades de negocio.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  size="lg"
                  variant="secondary"
                  asChild
                  className="bg-white text-primary hover:bg-white/90 min-w-44"
                >
                  <Link href="/chat">
                    <Bot className="size-5" />
                    Iniciar ahora — gratis
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  asChild
                  className="text-primary-foreground hover:bg-primary-foreground/10 min-w-44"
                >
                  <Link href="/dashboard">
                    Ver el panel de control
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary">
              <Zap className="size-3.5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm">CogniFlow</span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Plataforma SaaS de automatización comercial con IA · 2025
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacidad</a>
            <a href="#" className="hover:text-foreground transition-colors">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
