'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ChevronRight } from 'lucide-react';
import { Paciente } from '@/types';
import { Table, Column } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';

interface PacientesTableProps {
  pacientes: Paciente[];
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function calcEdad(fechaNacimiento: string) {
  const hoy = new Date();
  const nac = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nac.getFullYear();
  const m = hoy.getMonth() - nac.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < nac.getDate())) edad--;
  return edad;
}

const columns: Column<Paciente>[] = [
  {
    key: 'nombre',
    header: 'Paciente',
    cell: (p) => (
      <div>
        <p className="font-medium text-slate-900">
          {p.nombre} {p.apellido}
        </p>
        <p className="text-xs text-slate-400">{p.email}</p>
      </div>
    ),
  },
  {
    key: 'dni',
    header: 'DNI',
    cell: (p) => <span className="font-mono text-sm">{p.dni}</span>,
  },
  {
    key: 'fechaNacimiento',
    header: 'Edad',
    cell: (p) => (
      <span>
        {calcEdad(p.fechaNacimiento)} años
      </span>
    ),
  },
  {
    key: 'telefono',
    header: 'Teléfono',
  },
  {
    key: 'obraSocial',
    header: 'Obra Social',
    cell: (p) =>
      p.obraSocial ? (
        <span>{p.obraSocial}</span>
      ) : (
        <span className="text-slate-400 text-xs">Particular</span>
      ),
  },
  {
    key: 'ultimaVisita',
    header: 'Última Visita',
    cell: (p) =>
      p.ultimaVisita ? (
        <span>{formatDate(p.ultimaVisita)}</span>
      ) : (
        <span className="text-slate-400 text-xs">—</span>
      ),
  },
  {
    key: 'estado',
    header: 'Estado',
    cell: (p) => (
      <Badge variant={p.estado === 'activo' ? 'success' : 'default'}>
        {p.estado === 'activo' ? 'Activo' : 'Inactivo'}
      </Badge>
    ),
  },
  {
    key: 'id',
    header: '',
    cell: (p) => (
      <Link
        href={`/dashboard/pacientes/${p.id}`}
        className="inline-flex items-center gap-1 text-cyan-600 hover:text-cyan-700 text-sm font-medium"
      >
        Ver <ChevronRight className="w-3.5 h-3.5" />
      </Link>
    ),
    className: 'text-right',
  },
];

export function PacientesTable({ pacientes }: PacientesTableProps) {
  const [search, setSearch] = useState('');
  const [filtroEstado, setFiltroEstado] = useState<'todos' | 'activo' | 'inactivo'>('todos');

  const filtered = pacientes.filter((p) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      `${p.nombre} ${p.apellido}`.toLowerCase().includes(q) ||
      p.dni.replace(/\./g, '').includes(q.replace(/\./g, '')) ||
      p.email.toLowerCase().includes(q) ||
      p.telefono.includes(q);
    const matchEstado = filtroEstado === 'todos' || p.estado === filtroEstado;
    return matchSearch && matchEstado;
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="flex flex-col sm:flex-row gap-3 px-4 py-3 border-b border-slate-100">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            placeholder="Buscar por nombre, DNI o email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          />
        </div>
        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value as typeof filtroEstado)}
          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-700"
        >
          <option value="todos">Todos los estados</option>
          <option value="activo">Activos</option>
          <option value="inactivo">Inactivos</option>
        </select>
        <span className="self-center text-xs text-slate-400 whitespace-nowrap">
          {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>
      <Table columns={columns} data={filtered} emptyMessage="No se encontraron pacientes" />
    </div>
  );
}
