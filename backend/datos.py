turnos = [
    {"id": 1, "cancha": "Cancha 1", "hora": "6:00 p. m.", "precio": 120000, "disponible": True},
    {"id": 2, "cancha": "Cancha 1", "hora": "7:00 p. m.", "precio": 150000, "disponible": False},
    {"id": 3, "cancha": "Cancha 1", "hora": "8:00 p. m.", "precio": 150000, "disponible": True},
    {"id": 4, "cancha": "Cancha 2", "hora": "6:00 p. m.", "precio": 110000, "disponible": True},
    {"id": 5, "cancha": "Cancha 2", "hora": "7:00 p. m.", "precio": 140000, "disponible": False},
    {"id": 6, "cancha": "Cancha 2", "hora": "9:00 p. m.", "precio": 140000, "disponible": True},
]

reservas = []

usuarios = [
    {
        "id": 1,
        "nombre": "Laura Pérez",
        "correo": "laura@golpark.co",
        "contrasena_cifrada": "$argon2id$v=19$m=65536,t=3,p=4$Qt7dseoWPf44fFFatRE3kw$CTTnqpr3Y5kUUjhvFP4UiOberoCJ+0lgt9usFaB1JcA",
    },
    {
        "id": 2,
        "nombre": "Andrés Mora",
        "correo": "andres@golpark.co",
        "contrasena_cifrada": "$argon2id$v=19$m=65536,t=3,p=4$YSoEzOwySmkol+QLcqD74w$Tq4ydt7YjcmNdHbkzD630I4+zb6KADS57eLME2GjR4Q",
    },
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