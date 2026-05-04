import { Cita, HistoriaClinica, Paciente } from '@/types';

const pacientes: Paciente[] = [
  {
    id: 'p1',
    nombre: 'María',
    apellido: 'González',
    email: 'maria.gonzalez@email.com',
    telefono: '11-4523-7890',
    fechaNacimiento: '1985-03-12',
    dni: '28.456.789',
    estado: 'activo',
    fechaRegistro: '2022-01-15',
    obraSocial: 'OSDE',
    nroAfiliado: '123456789',
    ultimaVisita: '2026-04-20',
    direccion: 'Av. Rivadavia 1234, CABA',
  },
  {
    id: 'p2',
    nombre: 'Carlos',
    apellido: 'Rodríguez',
    email: 'carlos.rodriguez@email.com',
    telefono: '11-5634-2190',
    fechaNacimiento: '1978-07-22',
    dni: '24.112.334',
    estado: 'activo',
    fechaRegistro: '2021-06-03',
    obraSocial: 'Swiss Medical',
    nroAfiliado: '987654321',
    ultimaVisita: '2026-03-10',
    direccion: 'Calle Corrientes 5678, CABA',
  },
  {
    id: 'p3',
    nombre: 'Ana',
    apellido: 'Martínez',
    email: 'ana.martinez@email.com',
    telefono: '11-2234-5678',
    fechaNacimiento: '1992-11-05',
    dni: '35.678.901',
    estado: 'activo',
    fechaRegistro: '2023-02-20',
    ultimaVisita: '2026-04-28',
    direccion: 'Av. Santa Fe 900, CABA',
  },
  {
    id: 'p4',
    nombre: 'José',
    apellido: 'López',
    email: 'jose.lopez@email.com',
    telefono: '11-3345-6789',
    fechaNacimiento: '1965-09-14',
    dni: '16.890.234',
    estado: 'activo',
    fechaRegistro: '2020-08-11',
    obraSocial: 'Galeno',
    nroAfiliado: '456789012',
    ultimaVisita: '2026-01-15',
    direccion: 'Tucumán 432, Rosario',
  },
  {
    id: 'p5',
    nombre: 'Laura',
    apellido: 'Fernández',
    email: 'laura.fernandez@email.com',
    telefono: '11-4456-7890',
    fechaNacimiento: '1990-05-28',
    dni: '33.234.567',
    estado: 'inactivo',
    fechaRegistro: '2021-11-07',
    obraSocial: 'OSDE',
    nroAfiliado: '234567890',
    ultimaVisita: '2025-06-30',
    direccion: 'Belgrano 1100, Córdoba',
  },
  {
    id: 'p6',
    nombre: 'Diego',
    apellido: 'Sánchez',
    email: 'diego.sanchez@email.com',
    telefono: '11-5567-8901',
    fechaNacimiento: '1988-12-01',
    dni: '30.567.890',
    estado: 'activo',
    fechaRegistro: '2023-05-14',
    ultimaVisita: '2026-04-05',
  },
  {
    id: 'p7',
    nombre: 'Valentina',
    apellido: 'Pérez',
    email: 'valentina.perez@email.com',
    telefono: '11-6678-9012',
    fechaNacimiento: '2001-04-18',
    dni: '44.012.345',
    estado: 'activo',
    fechaRegistro: '2024-01-09',
    obraSocial: 'Medifé',
    nroAfiliado: '678901234',
    ultimaVisita: '2026-04-15',
    direccion: 'San Martín 78, Mendoza',
  },
  {
    id: 'p8',
    nombre: 'Roberto',
    apellido: 'Torres',
    email: 'roberto.torres@email.com',
    telefono: '11-7789-0123',
    fechaNacimiento: '1972-08-30',
    dni: '20.345.678',
    estado: 'inactivo',
    fechaRegistro: '2019-03-25',
    obraSocial: 'Swiss Medical',
    nroAfiliado: '345678901',
    ultimaVisita: '2024-11-20',
  },
  {
    id: 'p9',
    nombre: 'Camila',
    apellido: 'Romero',
    email: 'camila.romero@email.com',
    telefono: '11-8890-1234',
    fechaNacimiento: '1997-02-14',
    dni: '40.789.012',
    estado: 'activo',
    fechaRegistro: '2024-07-22',
    ultimaVisita: '2026-05-01',
    direccion: 'Lavalle 2200, CABA',
  },
  {
    id: 'p10',
    nombre: 'Martín',
    apellido: 'Díaz',
    email: 'martin.diaz@email.com',
    telefono: '11-9901-2345',
    fechaNacimiento: '1983-06-09',
    dni: '27.123.456',
    estado: 'activo',
    fechaRegistro: '2022-09-30',
    obraSocial: 'Galeno',
    nroAfiliado: '789012345',
    ultimaVisita: '2026-03-28',
    direccion: 'Palermo 560, CABA',
  },
];

const citas: Cita[] = [
  { id: 'c1', pacienteId: 'p1', fecha: '2026-05-10T09:00', duracion: 60, motivo: 'Limpieza dental', estado: 'confirmada' },
  { id: 'c2', pacienteId: 'p1', fecha: '2026-04-20T10:30', duracion: 45, motivo: 'Control de rutina', estado: 'completada', notas: 'Sin novedades.' },
  { id: 'c3', pacienteId: 'p1', fecha: '2026-02-05T11:00', duracion: 90, motivo: 'Extracción molar', estado: 'completada', notas: 'Se indicó reposo 48 h.' },
  { id: 'c4', pacienteId: 'p2', fecha: '2026-05-12T14:00', duracion: 60, motivo: 'Ortodoncia', estado: 'pendiente' },
  { id: 'c5', pacienteId: 'p2', fecha: '2026-03-10T09:30', duracion: 45, motivo: 'Control brackets', estado: 'completada' },
  { id: 'c6', pacienteId: 'p3', fecha: '2026-05-08T08:30', duracion: 30, motivo: 'Consulta dolor muela', estado: 'confirmada' },
  { id: 'c7', pacienteId: 'p3', fecha: '2026-04-28T15:00', duracion: 60, motivo: 'Blanqueamiento', estado: 'completada' },
  { id: 'c8', pacienteId: 'p4', fecha: '2026-05-15T10:00', duracion: 45, motivo: 'Prótesis', estado: 'pendiente' },
  { id: 'c9', pacienteId: 'p4', fecha: '2026-01-15T09:00', duracion: 60, motivo: 'Ajuste prótesis', estado: 'completada' },
  { id: 'c10', pacienteId: 'p6', fecha: '2026-05-07T11:30', duracion: 30, motivo: 'Urgencia dental', estado: 'confirmada' },
  { id: 'c11', pacienteId: 'p7', fecha: '2026-05-09T16:00', duracion: 60, motivo: 'Caries múltiples', estado: 'confirmada' },
  { id: 'c12', pacienteId: 'p7', fecha: '2026-04-15T10:00', duracion: 45, motivo: 'Primera consulta', estado: 'completada' },
  { id: 'c13', pacienteId: 'p9', fecha: '2026-05-01T09:00', duracion: 60, motivo: 'Limpieza', estado: 'completada' },
  { id: 'c14', pacienteId: 'p10', fecha: '2026-05-14T13:00', duracion: 90, motivo: 'Implante', estado: 'pendiente' },
  { id: 'c15', pacienteId: 'p10', fecha: '2026-03-28T10:30', duracion: 60, motivo: 'Evaluación implante', estado: 'completada' },
];

const historias: HistoriaClinica[] = [
  {
    id: 'h1',
    pacienteId: 'p1',
    citaId: 'c3',
    fecha: '2026-02-05',
    diagnostico: 'Caries profunda en molar inferior derecho',
    tratamiento: 'Extracción de pieza 46 bajo anestesia local',
    observaciones: 'Paciente toleró bien el procedimiento. Indicar reposo 48 h y antibiótico.',
  },
  {
    id: 'h2',
    pacienteId: 'p1',
    citaId: 'c2',
    fecha: '2026-04-20',
    diagnostico: 'Estado de salud bucal satisfactorio',
    tratamiento: 'Detartaje supragingival',
    observaciones: 'Leve gingivitis en sector anterior. Reforzar técnica de cepillado.',
  },
  {
    id: 'h3',
    pacienteId: 'p2',
    citaId: 'c5',
    fecha: '2026-03-10',
    diagnostico: 'Tratamiento ortodóntico en curso',
    tratamiento: 'Ajuste mensual de brackets metálicos',
    observaciones: 'Buen avance. Próximo control en 4 semanas.',
  },
  {
    id: 'h4',
    pacienteId: 'p3',
    citaId: 'c7',
    fecha: '2026-04-28',
    diagnostico: 'Tinción extrínseca por consumo de café',
    tratamiento: 'Blanqueamiento dental con peróxido de hidrógeno al 35%',
    observaciones: 'Resultado satisfactorio. Evitar alimentos con colorantes por 48 h.',
  },
  {
    id: 'h5',
    pacienteId: 'p10',
    citaId: 'c15',
    fecha: '2026-03-28',
    diagnostico: 'Edéntulo parcial en sector posterior maxilar',
    tratamiento: 'Evaluación para implante en posición 26',
    observaciones: 'Buena densidad ósea. Se programa cirugía de implante.',
  },
];

export async function getPacientes(): Promise<Paciente[]> {
  return pacientes;
}

export async function getPaciente(id: string): Promise<Paciente | undefined> {
  return pacientes.find((p) => p.id === id);
}

export async function getCitasByPaciente(pacienteId: string): Promise<Cita[]> {
  return citas
    .filter((c) => c.pacienteId === pacienteId)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
}

export async function getCitas(): Promise<Cita[]> {
  return citas.sort((a, b) => a.fecha.localeCompare(b.fecha));
}

export async function getHistoriasByPaciente(pacienteId: string): Promise<HistoriaClinica[]> {
  return historias
    .filter((h) => h.pacienteId === pacienteId)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
}
