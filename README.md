# 🧮 [calc](https://calc.dev.ar)

A simple calculator in your browser, because your browser is always open. No ads, no tracking.

![Working demo](demo.gif)

Because I'm tiring of using Google as a calculator plus I don't like the
calculator in my OS.

Don't worry, it works offline (thanks to a service worker).

## Features

- Runs entirely in the browser: no backend, no accounts, no ads, no tracking.
- Works offline once visited, and keeps working from the cache.
- Can be added as a search engine (OpenSearch). I prefer the `=` keyword.
  **Don't forget to press space after `=`**.
- Every expression is shareable via the URL hash.

## Usage

Open [calc.dev.ar](https://calc.dev.ar) and type an expression:

| Operator | Example | Try it |
| --- | --- | --- |
| Multiplication `*` | `2*4` | [2\*4](https://calc.dev.ar/#2*4) |
| Division `/` | `15/3` | [15/3](https://calc.dev.ar/#15%2F3) |
| Power `^` | `3^2` | [3^2](https://calc.dev.ar/#3^2) |
| Parentheses `()` | `((3+2)*(10-3))/4` | [((3+2)\*(10-3))/4](https://calc.dev.ar/#%28%283%2B2%29*%2810-3%29%29%2F4) |

Everything after `#` is the expression, so any result can be linked or bookmarked.

## Install as a search engine

The site ships an OpenSearch descriptor ([`opensearch.xml`](opensearch.xml)), so you can use it from the address bar.

### Firefox

Firefox discovers it automatically:

1. Open [calc.dev.ar](https://calc.dev.ar).
2. Click the search icon with the green **+** in the address bar and choose **Add "calc"**.
3. Optionally set `=` as its keyword in **Settings → Search**.

### Chrome

Chrome doesn't auto-discover OpenSearch descriptors, so add it manually:

1. Go to **Settings → Search engines → Manage search engines and site search**.
2. Next to **Site search**, click **Add**.
3. Fill in: search engine `calc`, shortcut `=` (or anything you like), URL `https://calc.dev.ar/#%s`.
4. Type `=` and a space in the address bar, then your expression.

## Development

Plain HTML, CSS and JavaScript in `index.html`, plus `worker.js` (offline cache) and `opensearch.xml` (search-engine integration). There is no build step, no tests and no dependencies.

Every push to `main` is published to GitHub Pages at [calc.dev.ar](https://calc.dev.ar).

## License

MIT © Rodrigo Arce. See [LICENSE](LICENSE).
