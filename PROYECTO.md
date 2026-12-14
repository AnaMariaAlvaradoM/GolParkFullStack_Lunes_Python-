# GolPark

Aplicación para consultar turnos de canchas sintéticas, crear reservas y cancelarlas.

## Ejecutar el backend

Desde la carpeta `backend/`:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

La API queda disponible en `http://localhost:8000`.

## Ejecutar el frontend

Desde la carpeta `frontend/`:

```bash
npm install
npm run dev
```

Vite usa `VITE_API_URL` como dirección del backend. El valor local está en
`frontend/.env`; para configurar otro entorno, copia `frontend/.env.example`
y actualiza la URL.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/turnos` | Lista los turnos disponibles y ocupados |
| GET | `/turnos/{turno_id}` | Consulta un turno |
| GET | `/reservas` | Lista las reservas |
| POST | `/reservas` | Crea una reserva |
| DELETE | `/reservas/{reserva_id}` | Cancela una reserva y libera su turno |

El frontend se adapta a pantallas móviles y presenta mensajes centralizados
para los errores de la API.
