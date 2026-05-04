import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Users, Calendar, FileText, Receipt, Clock, TrendingUp } from "lucide-react";
import Link from "next/link";

const stats = [
  {
    label: "Total Pacientes",
    value: "248",
    trend: "+12 este mes",
    icon: Users,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    label: "Citas Hoy",
    value: "8",
    trend: "3 pendientes de confirmar",
    icon: Calendar,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    label: "Historias Activas",
    value: "184",
    trend: "+5 esta semana",
    icon: FileText,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    label: "Facturas Pendientes",
    value: "12",
    trend: "$84.500 sin cobrar",
    icon: Receipt,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

const citasHoy = [
  { hora: "09:00", paciente: "Ana García", tratamiento: "Limpieza dental", estado: "confirmada" },
  { hora: "10:30", paciente: "Carlos López", tratamiento: "Extracción molar", estado: "pendiente" },
  { hora: "11:00", paciente: "María Fernández", tratamiento: "Ortodoncia - control", estado: "confirmada" },
  { hora: "14:00", paciente: "Juan Martínez", tratamiento: "Blanqueamiento dental", estado: "pendiente" },
  { hora: "15:30", paciente: "Laura Rodríguez", tratamiento: "Caries - empaste", estado: "confirmada" },
];

function EstadoBadge({ estado }: { estado: string }) {
  if (estado === "confirmada") return <Badge variant="success">Confirmada</Badge>;
  if (estado === "pendiente") return <Badge variant="warning">Pendiente</Badge>;
  return <Badge variant="danger">Cancelada</Badge>;
}

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Buen día, Dr. Rodríguez</h1>
        <p className="text-slate-500 text-sm mt-0.5">Viernes, 2 de mayo de 2026</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="flex items-start gap-4 py-5">
                <div
                  className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="min-w-0">
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-600">{stat.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {stat.trend}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Citas del día */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-500" />
              <h2 className="text-sm font-semibold text-slate-900">Citas de hoy</h2>
              <span className="text-xs text-slate-400 font-normal">— Viernes 2 de mayo</span>
            </div>
            <Link
              href="/dashboard/citas"
              className="text-xs text-cyan-600 hover:text-cyan-700 font-medium transition-colors"
            >
              Ver agenda completa →
            </Link>
          </div>
        </CardHeader>
        <div className="divide-y divide-slate-50">
          {citasHoy.map((cita, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-6 py-3 hover:bg-slate-50 transition-colors"
            >
              <span className="text-sm font-mono font-medium text-slate-400 w-12 flex-shrink-0">
                {cita.hora}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900">{cita.paciente}</p>
                <p className="text-xs text-slate-500 truncate">{cita.tratamiento}</p>
              </div>
              <EstadoBadge estado={cita.estado} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
