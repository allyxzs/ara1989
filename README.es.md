# ara1989 · Cooking Class Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Planifica menú, estaciones y tiempos para que la clase termine comiendo, no corriendo.**

## Qué hace

Divide una clase de cocina en demostración, práctica y degustación, calcula alumnos por estación y por instructor, minutos por plato y porciones para emplatar, y avisa de mesas saturadas, rotaciones ajustadas, instructores sobrecargados y menús demasiado ambiciosos.

## Demo (determinista, sin conexión)

```bash
./bin/ara1989 demo
./bin/ara1989 class exemplo/class.json
```

```json
{
  "skill": "beginner",
  "students": 18,
  "students_per_station": 3,
  "groups": 6,
  "demo_min": 23,
  "hands_on_min": 112,
  "tasting_min": 15,
  "rotation_min": 37.3,
  "portions_to_plate": 54,
  "students_per_instructor": 9,
  "warnings": [
    "beginner_pace"
  ]
}
```

![Captura](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1989 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1989 serve        # http://127.0.0.1:19890
./bin/ara1989 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1989","porta":19890}` |
| `GET /api/demo` | resultado de la demo determinista |
| `POST /api/class` | cálculo principal, cuerpo JSON como `exemplo/class.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos del núcleo, la validación, el determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: solo escucha en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Una heurística de tiempos, no un plan de estudios: las clases reales se retrasan con llegadas tarde, cola del horno y necesidades dietéticas. Verifica alergias con cada alumno antes, mantén primeros auxilios y seguridad contra incendios, y deja margen en el horario.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).
