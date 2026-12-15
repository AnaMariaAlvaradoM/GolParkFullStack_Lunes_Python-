# GolPark

Aplicación para consultar los turnos de las canchas de fútbol 5 y reservarlos. El backend usa FastAPI y el frontend usa React.

## Requisitos

- Python con las dependencias de `backend/requirements.txt` instaladas.
- Node.js y las dependencias del frontend instaladas desde `frontend/` con `npm install`.
- Configurar `frontend/.env` con la URL de la API:

```env
VITE_API_URL=http://localhost:8000
```

## Iniciar el backend

Desde la carpeta `backend/`, ejecuta:

```bash
uvicorn main:app --reload
```

La API queda disponible en `http://localhost:8000`.

## Iniciar el frontend

En otra terminal, desde la carpeta `frontend/`, ejecuta:

```bash
npm run dev
```

Vite mostrará la dirección local de la aplicación (por defecto, `http://localhost:5173`).

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/turnos` | Lista todos los turnos y su disponibilidad. |
| GET | `/turnos/{turno_id}` | Consulta un turno por su identificador. |
| POST | `/reservas` | Crea una reserva con `turno_id`, `equipo` y `celular`. |
| GET | `/reservas` | Lista las reservas creadas. |
