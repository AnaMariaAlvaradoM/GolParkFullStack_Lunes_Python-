turnos = [
    {"id": 1, "cancha": "Cancha 1", "hora": "6:00 p. m.", "precio": 120000, "disponible": True},
    {"id": 2, "cancha": "Cancha 1", "hora": "7:00 p. m.", "precio": 150000, "disponible": False},
    {"id": 3, "cancha": "Cancha 1", "hora": "8:00 p. m.", "precio": 150000, "disponible": True},
    {"id": 4, "cancha": "Cancha 2", "hora": "6:00 p. m.", "precio": 118000, "disponible": True},
    {"id": 5, "cancha": "Cancha 2", "hora": "7:00 p. m.", "precio": 140000, "disponible": False},
    {"id": 6, "cancha": "Cancha 2", "hora": "9:00 p. m.", "precio": 140000, "disponible": True},
]

reservas = []

usuarios = [
    {"id": 1, 
     "nombre": "Laura Pérez", 
     "correo": "laura@golpark.co", 
     "contrasena_cifrada": "$argon2id$v=19$m=65536,t=3,p=4$I1a0XMUzCe9fMAg2XcO42A$q4IUEG9gS0w8s8bRSlEMDJQNuSewfV1a6J24kvLGYo4"},
     
    {"id": 2, 
     "nombre": "Andrés Mora", 
     "correo": "andres@golpark.co", 
     "contrasena_cifrada": "$argon2id$v=19$m=65536,t=3,p=4$Tf49kam5O6n3mxUI/mkGHA$eReczKkZsvJGYRn6K4oWrKPndmQPN1NkKUHvPbE5QIQ"},
]


def buscar_turno(turno_id):
    for turno in turnos:
        if turno["id"] == turno_id:
            return turno
    return None

def buscar_usuario(correo):
    for usuario in usuarios:
        if usuario["correo"] == correo:
            return usuario
    return None