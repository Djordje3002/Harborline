<h1 align="center">Harborline</h1>

<p align="center">Follow a container ship into Rotterdam, then rotate the port to see where each crane places its cargo.</p>

<p align="center"><a href="https://djordje3002.github.io/Harborline/"><strong>Start the voyage ↗</strong></a> &nbsp; · &nbsp; JavaScript · Canvas 2D · Map projections</p>

[![Harborline’s projected terminal with cargo stacks, cranes and a docked ship](port.jpg)](https://djordje3002.github.io/Harborline/#simulator)

[Port simulator](https://djordje3002.github.io/Harborline/#simulator) · [Route globe](https://djordje3002.github.io/Harborline/#network) · [Run locally](#run-locally)

## From quay to globe

The port and globe both use Canvas 2D. In the yard, depth sorting keeps the nearest container in front. On the globe, the same idea hides the far side of the shipping route. Switch between the two views to compare them.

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

[Start the voyage ↗](https://djordje3002.github.io/Harborline/) · [More interactive projects](https://github.com/Djordje3002#03--creative-development--3d)
