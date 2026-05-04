export default async function HistoriaClinicaDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <div>Historia Clínica {id}</div>;
}
