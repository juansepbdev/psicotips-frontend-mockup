import {
  TrendingDown,
  TrendingUp,
  Users,
  MessageSquare,
  FileText,
  FileCheck,
  Activity,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { MetricaKPI } from "@/lib/types"

interface StatsCardProps {
  metrica: MetricaKPI
}

const iconMap: Record<string, LucideIcon> = {
  Users,
  MessageSquare,
  FileText,
  FileCheck,
  Activity,
}

const colorMap: Record<string, string> = {
  indigo: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  violet: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
  green: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  amber: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
}

export function StatsCard({ metrica }: StatsCardProps) {
  const Icon = iconMap[metrica.icono] ?? Activity
  const isPositive = metrica.variacion >= 0
  const colorClass = colorMap[metrica.color] ?? colorMap.indigo

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-muted-foreground truncate">{metrica.titulo}</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">
              {metrica.valor.toLocaleString("es-CO")}
              {metrica.unidad && (
                <span className="ml-1 text-base font-normal text-muted-foreground">{metrica.unidad}</span>
              )}
            </p>
          </div>
          <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", colorClass)}>
            <Icon className="size-5" />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-xs">
          {isPositive ? (
            <TrendingUp className="size-3.5 text-green-600 dark:text-green-400" />
          ) : (
            <TrendingDown className="size-3.5 text-red-500 dark:text-red-400" />
          )}
          <span
            className={cn(
              "font-medium",
              isPositive ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
            )}
          >
            {isPositive ? "+" : ""}
            {metrica.variacion.toFixed(1)}%
          </span>
          <span className="text-muted-foreground">vs. mes anterior</span>
        </div>
      </CardContent>
    </Card>
  )
}

export function StatsCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="mt-2 h-8 w-20" />
          </div>
          <Skeleton className="size-10 rounded-xl" />
        </div>
        <Skeleton className="mt-3 h-3.5 w-36" />
      </CardContent>
    </Card>
  )
}
