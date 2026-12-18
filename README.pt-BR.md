# ara1989 · Cooking Class Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Planeje cardápio, estações e tempos para a aula terminar comendo, não correndo.**

## O que faz

Divide uma aula de culinária em demonstração, prática e degustação, calcula alunos por estação e por instrutor, minutos por prato e porções para empratar, e alerta para mesas lotadas, rodízios apertados, instrutores sobrecarregados e cardápios ambiciosos demais.

## Demo (determinística, offline)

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

![Print](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1989 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1989 serve        # http://127.0.0.1:19890
./bin/ara1989 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1989","porta":19890}` |
| `GET /api/demo` | resultado da demo determinística |
| `POST /api/class` | cálculo principal, corpo JSON como `exemplo/class.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: só escuta em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Uma heurística de tempos, não um currículo: aulas reais atrasam com chegadas tardias, fila do forno e restrições alimentares. Confira alergias com cada aluno antes, mantenha primeiros socorros e segurança contra fogo, e deixe folga no cronograma.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).
