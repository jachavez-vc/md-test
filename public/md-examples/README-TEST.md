# Documento de prueba Mermaid

Este archivo incluye varios tipos de gráficos para verificar el renderizado.

---

## 1. Flujo básico (Flowchart)

```mermaid
graph TD
  A[Inicio] --> B{¿Es válido?}
  B -- Sí --> C[Procesar datos]
  B -- No --> D[Mostrar error]
  C --> E[Fin]
  D --> E
```

---

## 2. Diagrama de secuencia

```mermaid
sequenceDiagram
  participant Usuario
  participant Frontend
  participant Backend

  Usuario->>Frontend: Hace petición
  Frontend->>Backend: GET /api/data
  Backend-->>Frontend: Respuesta JSON
  Frontend-->>Usuario: Renderiza datos
```

---

## 3. Diagrama de clases

```mermaid
classDiagram
  class Animal {
    +String nombre
    +hacerSonido()
  }

  class Perro {
    +ladrar()
  }

  Animal <|-- Perro
```

---

## 4. Gráfico de estado

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Loading: iniciar carga
  Loading --> Success: ok
  Loading --> Error: fallo
  Success --> [*]
  Error --> Idle
```

---

## 5. Pie chart

```mermaid
pie title Uso de tecnologías
  "Next.js" : 45
  "React" : 30
  "Tailwind" : 20
  "Otros" : 5
```