import { UserPlus } from 'lucide-react';
import { getPacientes } from '@/lib/data';
import { PacientesTable } from '@/components/pacientes/PacientesTable';
import { Button } from '@/components/ui/Button';

export default async function PacientesPage() {
  const pacientes = await getPacientes();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pacientes</h1>
          <p className="text-sm text-slate-500 mt-0.5">{pacientes.length} pacientes registrados</p>
        </div>
        <Button>
          <UserPlus className="w-4 h-4" />
          Nuevo Paciente
        </Button>
      </div>
      <PacientesTable pacientes={pacientes} />
    </div>
  );
}
