# PROYECTO GolPark FullStack Modulo 1

En este apartado se explica la funcionalidad del proyecto y como ejecutarlo respectivamente para su visualización.

Durante el proyecto se fue creando el Frontend y el Backend respectivamente durante 5 Fases de la siguiente manera:
1. Fase 0: Se realizo la primera vista de la página con html, css y js solamente.
2. Fase 1: Con lo anteriormente, se descargo la libreria React con herramientas como Vite para la construcción del Frontend y Tailwind un framework basado en CSS pero con una diferente estructura para el diseño, donde se paso lo anteriormente hecho en la Fase 0 a una extension de JS llamada JSX .
3. Fase 2: Se realizo el formulario donde el Usuario podia entrar a las clases que estuvieran disponibles y llenar datos como nombre de equipo y celular donde la reserva se agregaba a una lista y se realizaban cambios a los botones.
4. Fase 3: Se fueron agregando mas carpetas donde se ordeno el Frontend y pasamos al backend para configurar las rutas donde se dirigian los Usuarios al momento de seleccionar un boton u opción de la página donde cada pestaña mostraba su respectivo contenido, dando la opción de seleccionar o no si se podía elegir un cupo.
5. Fase 4: Para finalizar se ordeno de mejor manera la nav-bar o barra de navegación para que funcionara de manera independiente a la página donde se agrego el Ingreso para en el Modulo 2 comenzar con las cuentas respectivas de los Usuarios.

## Ejecución del Frontend y Backend

- Backend: Para el Backend se debe:
1. Dar click derecho en la carpeta del proyecto nombrada "backend".
2. Open in Integrated Terminal o abrir en terminal ingregada
3. En la consola se ejecuta el comando 
```bash
uvicorn main:app --reload
```
4. Se abrira en un LocalHost normalmente en "http://localhost:8000" 

- Frontend: Para el Frontend se debe:
1. Dar click derecho en la carpeta del proyecto nombrada "frontend".
2. Open in Integrated Terminal o abrir en terminal ingregada.
3. En la consola se ejecuta el comando 
```bash
npm run dev
```
4. Se abrira en un LocalHost "http://localhost:5173/" que se puede abrir en cualquier navegador donde se podrá ver la página web.

## Endpoints

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| GET | /turnos | Obtiene la lista de turnos disponibles. |
| GET | /turnos/{id} | Obtiene la información de un turno especifico según su ID. |
| POST | /reservas | Crea una nueva reserva con los datos enviados. |
| GET | /reservas | Obtiene la lista de reservas ya registradas. |
