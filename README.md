# AlgoLab — Algorithm Visualizer

An interactive computer science lab for animated sorting, binary search and basic data structures.

**[Open live demo](https://mek-khondakar.github.io/algorithm-visualizer/)** · [GitHub profile](https://github.com/mek-khondakar)

## Desktop preview

![Desktop preview of AlgoLab — Algorithm Visualizer](docs/desktop-preview.jpg)

Captured from the live GitHub Pages deployment in a 1348 × 926 desktop browser.

## Features

- Bubble sort, selection sort and insertion sort
- Binary search on a sorted array with editable target
- Play, pause, manual step forward/back, reset and speed controls
- Comparison and swap counters, explanation and pseudocode
- Interactive stack (LIFO) and queue (FIFO) explorers

## Technology

HTML5, CSS3, JavaScript (ES modules). No external UI frameworks or services are needed.

## Run locally

1. Clone this repository or download the source.
2. From the repository folder, run a static server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in a browser.

## Testing

Run:

```sh
node --test
```

Sorting accuracy, input preservation, binary search found/not-found and parser validation.

## Structure

- `index.html` — responsive application layout.
- `style.css` — styling, responsive breakpoints and states.
- `app.js` — interaction and rendering.
- `utils.js` — shared helpers.
- `logic.js` — pure domain logic functions and calculations.
- `logic.test.js` — automated Node.js unit tests.
- `package.json` — dependency-free Node test command.

## Notes and limitations

The animations keep frames in memory for teaching. Algorithm complexity labels describe the underlying algorithms, not the storage cost of the visualization.

## Project context

A learning-oriented portfolio project created with AI-assisted development for the repository owner's study and practice. The source is available for review, learning and further improvement.
