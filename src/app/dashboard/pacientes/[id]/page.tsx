import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Phone, Mail, MapPin, CreditCard, Calendar, FileText } from 'lucide-react';
import { getCitasByPaciente, getHistoriasByPaciente, getPaciente } from '@/lib/data';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, Column } from '@/components/ui/Table';
import { Cita, EstadoCita, HistoriaClinica } from '@/types';

function formatDate(iso: string) {
  const [y, m, d] = iso.split('T')[0].split('-');
  return `${d}/${m}/${y}`;
}

function formatDateTime(iso: string) {
  const [date, time] = iso.split('T');
  const [y, m, d] = date.split('-');
  return `${d}/${m}/${y} ${time ?? ''}`.trim();
}

function calcEdad(fechaNacimiento: string) {
  const hoy = new Date();
  const nac = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nac.getFullYear();
  const m = hoy.getMonth() - nac.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < nac.getDate())) edad--;
  return edad;
}

const estadoCitaVariant: Record<EstadoCita, 'info' | 'success' | 'warning' | 'default'> = {
  confirmada: 'info',
  completada: 'success',
  pendiente: 'warning',
  cancelada: 'default',
};

const citaColumns: Column<Cita>[] = [
  {
    key: 'fecha',
    header: 'Fecha',
    cell: (c) => <span className="font-mono text-sm">{formatDateTime(c.fecha)}</span>,
  },
  { key: 'motivo', header: 'Motivo' },
  {
    key: 'duracion',
    header: 'Duración',
    cell: (c) => <span>{c.duracion} min</span>,
  },
  {
    key: 'estado',
    header: 'Estado',
    cell: (c) => (
      <Badge variant={estadoCitaVariant[c.estado]}>
        {c.estado.charAt(0).toUpperCase() + c.estado.slice(1)}
      </Badge>
    ),
  },
];

const historiaColumns: Column<HistoriaClinica>[] = [
  {
    key: 'fecha',
    header: 'Fecha',
    cell: (h) => <span className="font-mono text-sm">{formatDate(h.fecha)}</span>,
  },
  { key: 'diagnostico', header: 'Diagnóstico' },
  { key: 'tratamiento', header: 'Tratamiento' },
  {
    key: 'observaciones',
    header: 'Observaciones',
    cell: (h) =>
      h.observaciones ? (
        <span className="text-slate-500 text-xs">{h.observaciones}</span>
      ) : (
        <span className="text-slate-300">—</span>
      ),
  },
];

export default async function PacienteDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [paciente, citas, historias] = await Promise.all([
    getPaciente(id),
    getCitasByPaciente(id),
    getHistoriasByPaciente(id),
  ]);

  if (!paciente) notFound();

  const citasProximas = citas.filter(
    (c) => c.estado === 'pendiente' || c.estado === 'confirmada'
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/pacientes"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Pacientes
        </Link>
        <span className="text-slate-300">/</span>
        <span className="text-sm font-medium text-slate-700">
          {paciente.nombre} {paciente.apellido}
        </span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0">
            <span className="text-cyan-700 font-bold text-xl">
              {paciente.nombre[0]}{paciente.apellido[0]}
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {paciente.nombre} {paciente.apellido}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={paciente.estado === 'activo' ? 'success' : 'default'}>
                {paciente.estado === 'activo' ? 'Activo' : 'Inactivo'}
              </Badge>
              <span className="text-sm text-slate-400">
                {calcEdad(paciente.fechaNacimiento)} años · DNI {paciente.dni}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Datos personales */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-700 text-sm">Datos personales</h2>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <InfoRow icon={<Phone className="w-4 h-4" />} label="Teléfono" value={paciente.telefono} />
            <InfoRow icon={<Mail className="w-4 h-4" />} label="Email" value={paciente.email} />
            {paciente.direccion && (
              <InfoRow icon={<MapPin className="w-4 h-4" />} label="Dirección" value={paciente.direccion} />
            )}
            <InfoRow icon={<Calendar className="w-4 h-4" />} label="Nacimiento" value={formatDate(paciente.fechaNacimiento)} />
            <InfoRow icon={<CreditCard className="w-4 h-4" />} label="Registro" value={formatDate(paciente.fechaRegistro)} />
          </CardContent>
        </Card>

        {/* Cobertura */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-700 text-sm">Cobertura médica</h2>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {paciente.obraSocial ? (
              <>
                <InfoRow icon={<CreditCard className="w-4 h-4" />} label="Obra Social" value={paciente.obraSocial} />
                {paciente.nroAfiliado && (
                  <InfoRow icon={<FileText className="w-4 h-4" />} label="Nro. Afiliado" value={paciente.nroAfiliado} />
                )}
              </>
            ) : (
              <p className="text-sm text-slate-400">Paciente particular — sin obra social</p>
            )}
          </CardContent>
        </Card>

        {/* Resumen */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-700 text-sm">Resumen</h2>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <StatRow label="Total citas" value={String(citas.length)} />
            <StatRow label="Citas próximas" value={String(citasProximas.length)} />
            <StatRow label="Historias clínicas" value={String(historias.length)} />
            {paciente.ultimaVisita && (
              <StatRow label="Última visita" value={formatDate(paciente.ultimaVisita)} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Citas */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-slate-700 text-sm">Citas ({citas.length})</h2>
        </CardHeader>
        <Table columns={citaColumns} data={citas} emptyMessage="Sin citas registradas" />
      </Card>

      {/* Historias */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-slate-700 text-sm">
            Historias clínicas ({historias.length})
          </h2>
        </CardHeader>
        <Table columns={historiaColumns} data={historias} emptyMessage="Sin historias clínicas" />
      </Card>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-slate-400 mt-0.5 flex-shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-sm text-slate-700 break-words">{value}</p>
      </div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-semibold text-slate-800">{value}</span>
    </div>
  );
}
