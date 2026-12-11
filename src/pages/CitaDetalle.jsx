import { useParams, Link } from 'react-router-dom';

const citas = [
  { id: 1, paciente: 'Juan Pérez', doctor: 'Dra. Gómez', fecha: '2026-12-15', hora: '10:00' },
  { id: 2, paciente: 'María López', doctor: 'Dr. Ramírez', fecha: '2026-12-16', hora: '11:30' },
  { id: 3, paciente: 'Carlos Ruiz', doctor: 'Dra. Gómez', fecha: '2026-12-17', hora: '09:00' },
];

function CitaDetalle() {
  const { id } = useParams();
  const cita = citas.find((c) => String(c.id) === id);
  return (
    <div>
      <h2>Detalles de la Cita</h2>
      <p>ID de la cita: {id}</p>
      {cita ? (
        <>
          <p>Paciente: {cita.paciente}</p>
          <p>Doctor: {cita.doctor}</p>
          <p>Fecha: {cita.fecha}</p>
          <p>Hora: {cita.hora}</p>
        </>
      ) : (
        <p>Cita no encontrada.</p>
      )}
      <Link to="/citas">Volver a la lista</Link>
    </div>
  );
}

export default CitaDetalle;
