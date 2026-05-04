export type EstadoPaciente = 'activo' | 'inactivo';
export type EstadoCita = 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
export type EstadoFactura = 'pendiente' | 'pagada' | 'vencida';

export interface Paciente {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  fechaNacimiento: string;
  dni: string;
  estado: EstadoPaciente;
  fechaRegistro: string;
  obraSocial?: string;
  nroAfiliado?: string;
  ultimaVisita?: string;
  direccion?: string;
}

export interface Cita {
  id: string;
  pacienteId: string;
  fecha: string;
  duracion: number;
  motivo: string;
  estado: EstadoCita;
  notas?: string;
}

export interface HistoriaClinica {
  id: string;
  pacienteId: string;
  citaId?: string;
  fecha: string;
  diagnostico: string;
  tratamiento: string;
  observaciones?: string;
}

export interface FacturaItem {
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
}

export interface Factura {
  id: string;
  pacienteId: string;
  citaId?: string;
  fecha: string;
  monto: number;
  estado: EstadoFactura;
  items: FacturaItem[];
}
