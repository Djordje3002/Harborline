# Harborline · Maritime logistics

[**Start the voyage](https://djordje3002.github.io/Harborline/) · [Port simulator](https://djordje3002.github.io/Harborline/#simulator) · [Route globe](https://djordje3002.github.io/Harborline/#network) · [Run locally](#run-locally)

Follow a container ship from open water to a simulated Rotterdam terminal. Rotate the port to see how cranes move cargo, then trace the voyage on a globe. The terminal and globe use two different projections drawn with JavaScript and Canvas 2D.

[![Harborline’s projected terminal with cargo stacks, cranes and a docked ship](port.jpg)](https://djordje3002.github.io/Harborline/#simulator)

## Explore the terminal

1. Switch from **Overview** to **Berth** and then **Yard**. Drag to change the viewing angle and watch the container stacks overlap.
2. Pause the simulation to inspect a crane and its load. Resume to follow cargo vehicles along the quay.
3. In **Network**, switch from **Asia → Europe** to **Transatlantic**. Both routes end in Rotterdam. Watch the globe turn to show the new origin.

| Open ocean | Arrival at port |
| --- | --- |
| ![Container ship at dusk](assets/ocean.jpg) | ![Container terminal at blue hour](assets/terminal.jpg) |

## Rendering decisions

| Scene | What the code does |
| --- | --- |
| Voyage | The scroll position drives a shared progress value for the images, text and transition into the terminal model. |
| Port | `drawPort()` rotates ground coordinates, projects height onto the canvas and sorts cargo stacks by projected depth before painting. |
| Globe | `globe()` projects latitude and longitude onto a sphere and uses depth to hide the far side of the route. |

The [rendering code](script.js) checks which canvases are near the viewport before drawing. [index.html](index.html) provides the chapter controls and dialog. [style.css](style.css) handles responsive layout and reduced motion.

## Scope

The vessel and terminal images are generated artwork. The routes, crane movements and utilization figures are simulated. Harborline has no live vessel feed and should only be used to explore the visualization.

## Run locally

From the repository root, start a static server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000/). No package installation or build step is required.
