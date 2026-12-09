# Contour Saddle Cell Lab

When the current corners define an interior saddle, **Set contour to saddle level** moves the contour directly to its four-branch crossing.

Set the corner heights of a synthetic cell and inspect how the saddle determines contour connectivity.

[Open the browser app](https://surfingcoder.com/apps/contour-saddle-cell-lab/)

![Browser capture of the working app](docs/demo.webp)

Set the four corner heights and level to inspect different contour connections. The lab also marks corner and edge intersections when their heights equal the selected level.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
