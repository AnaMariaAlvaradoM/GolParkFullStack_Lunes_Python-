# GolPark

Sistema de reservas de canchas sintéticas de fútbol 5: la persona ve los turnos del día, entra al detalle de uno y lo reserva con el nombre de su equipo y su celular.

## Cómo correrlo

### Backend (FastAPI) · puerto 8000

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

En macOS o Linux, el tercer comando es `source .venv/bin/activate`.

### Frontend (React + Vite) · puerto 5173

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

En macOS o Linux, el tercer comando es `cp .env.example .env`.

## Endpoints

| Método | Ruta | Respuesta |
|---|---|---|
| GET | `/turnos` | 200 · lista de los 6 turnos |
| GET | `/turnos/{turno_id}` | 200 · un turno · 404 si no existe |
| POST | `/reservas` | 201 · la reserva creada · 404 turno inexistente · 409 turno ocupado · 422 datos no válidos |
| GET | `/reservas` | 200 · lista de reservas |
