"use client"

import { useEffect, useState } from "react"
import {
  BookOpen,
  Briefcase,
  Eye,
  GitBranch,
  Search,
  Star,
  Trophy,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/EmptyState"
import { getArticulos } from "@/lib/api"
import { categoriaConocimientoConfig, formatFechaCorta } from "@/lib/utils"
import type { ArticuloConocimiento, CategoriaConocimiento } from "@/lib/types"
import { cn } from "@/lib/utils"

const categoriaIconos: Record<CategoriaConocimiento, React.ElementType> = {
  servicios: Briefcase,
  metodologias: GitBranch,
  casos_exito: Trophy,
  lineamientos: BookOpen,
  buenas_practicas: Star,
}

const categorias: Array<{ value: CategoriaConocimiento | "todos"; label: string }> = [
  { value: "todos", label: "Todos" },
  { value: "servicios", label: "Servicios" },
  { value: "metodologias", label: "Metodologías" },
  { value: "casos_exito", label: "Casos de éxito" },
  { value: "lineamientos", label: "Lineamientos" },
  { value: "buenas_practicas", label: "Buenas prácticas" },
]

export default function ConocimientoPage() {
  const [articulos, setArticulos] = useState<ArticuloConocimiento[]>([])
  const [loading, setLoading] = useState(true)
  const [busqueda, setBusqueda] = useState("")
  const [categoria, setCategoria] = useState<string>("todos")

  useEffect(() => {
    setLoading(true)
    getArticulos({
      busqueda: busqueda || undefined,
      categoria: categoria !== "todos" ? (categoria as CategoriaConocimiento) : undefined,
    }).then((data) => {
      setArticulos(data)
      setLoading(false)
    })
  }, [busqueda, categoria])

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Base de conocimiento</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Repositorio de servicios, metodologías, casos de éxito y lineamientos
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-lg">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="pl-9"
          placeholder="Buscar artículos, servicios, metodologías…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {categorias.map((cat) => {
          const isActive = categoria === cat.value
          return (
            <Button
              key={cat.value}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => setCategoria(cat.value)}
              className="h-8"
            >
              {cat.label}
            </Button>
          )
        })}
      </div>

      {/* Count */}
      {!loading && (
        <p className="text-sm text-muted-foreground -mt-2">
          {articulos.length} artículo{articulos.length !== 1 ? "s" : ""} encontrado{articulos.length !== 1 ? "s" : ""}
        </p>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-5">
                <Skeleton className="h-5 w-20 rounded-full mb-3" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="mt-2 h-4 w-4/5" />
                <Skeleton className="mt-4 h-3.5 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : articulos.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No se encontraron artículos"
          description="Intenta con otros términos de búsqueda o categoría."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {articulos.map((art) => {
            const cfg = categoriaConocimientoConfig[art.categoria]
            const Icon = categoriaIconos[art.categoria]
            return (
              <Card
                key={art.id}
                className="group flex flex-col hover:shadow-md transition-shadow cursor-pointer"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                        cfg.color
                      )}
                    >
                      <Icon className="size-3" />
                      {cfg.label}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Eye className="size-3" />
                      {art.vistas}
                    </span>
                  </div>
                  <h3 className="mt-2 font-semibold text-sm leading-snug group-hover:text-primary transition-colors">
                    {art.titulo}
                  </h3>
                </CardHeader>
                <CardContent className="flex-1 pt-0">
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {art.resumen}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {art.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-[10px] text-muted-foreground/70">
                    Actualizado: {formatFechaCorta(art.fechaActualizacion)} · {art.autor}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
