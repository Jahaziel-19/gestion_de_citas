const citas = [
  { id: 1, paciente: 'Juan Pérez', doctor: 'Dra. Gómez', fecha: '2026-12-15', hora: '10:00' },
  { id: 2, paciente: 'María López', doctor: 'Dr. Ramírez', fecha: '2026-12-16', hora: '11:30' },
  { id: 3, paciente: 'Carlos Ruiz', doctor: 'Dra. Gómez', fecha: '2026-12-17', hora: '09:00' },
];

function Citas() {
  return (
    <div>
      <h2>Lista de Citas Médicas</h2>
      <ul>
        {citas.map((cita) => (
          <li key={cita.id}>
            <a href={`/cita/${cita.id}`}>{cita.paciente} - {cita.fecha} {cita.hora}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Citas;
