# Adivina el número (DWEC05 – Tarea de evaluación 01)

Aplicación SPA en Angular para configurar una partida, adivinar un número aleatorio y consultar un resumen con las mejores partidas.

## Demo

https://pgomez-birt.github.io/gomez_zubizarreta_paul_DWEC05_TareaEvaluativa01/

## Funcionalidades

- **Configuración (ejercicio 1):** formulario reactivo con nombre, apellido, rango máximo (mínimo 4) e intentos. Validación en tiempo real, con mensajes en rojo y tick verde. "Recoger Datos" solo se activa si todo es válido.
- **Partida (ejercicio 2):** mensaje de bienvenida, bloqueo de los campos de configuración, barra de intentos restantes y pistas por colores: *Te pasaste*, *Caliente*, *Templado*, *Frío* y *Has Ganado*. Al terminar, el botón *Nueva partida* vuelve a la configuración sin recargar la página.
- **Extra (ejercicio 3):** ranking de las 10 mejores partidas guardado en `localStorage`, ordenado por intentos usados (y por rango en caso de empate), con opción de borrarlo.
- **Resumen:** cuatro indicadores (victorias, mejor marca, media de intentos y jugadores) y un gráfico de barras interactivo: se filtra por rango y, al pulsar una barra, resalta esas partidas en el ranking.

## Estructura

```
src/app/
├── models/                 Modelo de datos (Configuracion) y lógica de pistas (pista.ts)
├── configuracion-form/     Ejercicio 1: formulario de configuración
├── juego/                  Ejercicio 2: lógica y pistas de la partida
├── ranking/                Extra: servicio de ranking con localStorage
└── resumen/                Resumen: KPIs y gráfico interactivo
```

## Instalación y uso

```bash
npm install
npm start
```

Abre `http://localhost:4200/` en el navegador.

## Tests

```bash
npm test
```

Pruebas unitarias de la lógica de pistas, del servicio de ranking y del componente principal.

## Compilar

```bash
npm run build
```

## Autoría

Paul Gómez Zubizarreta
