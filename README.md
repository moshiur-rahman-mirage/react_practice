# React Learning Lab

A small, hands-on playground for learning React. Every topic has:

1. **Concept**: what it is, in plain words
2. **Why**: the problem it solves
3. **Example**: the real source code of the demo
4. **Try it**: a live, interactive demo
5. **Under the hood**: what React does internally
6. **When to use**: practical use cases
7. **Common mistakes**: traps to avoid

48 topics in 7 sections: Fundamentals, State, Hooks, Lifecycle & Effects, Forms, Advanced Concepts, and App Architecture.

## Run it locally

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
npm install      # install dependencies (only React, ReactDOM, Vite)
npm run dev      # start the dev server, then open the URL it prints (usually http://localhost:5173)
```

Other commands:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## How to experiment

- Every demo is **one small file** in `src/demos/`. The code panel on each page shows that file's path.
- Open the file, change something, save. The page updates instantly (hot reload).
- Each demo is isolated. If you break one, the **↺ Reset demo** button remounts it, and a crash never takes down the rest of the app.
- Keep the browser console open (F12). Some demos log to it.

## Project structure

```
src/
├── main.jsx            Entry point (renders <App /> inside StrictMode)
├── App.jsx             Sidebar + the selected topic page
├── styles.css          All styles, including small helper classes used by demos (.btn, .box, .row…)
├── demoFiles.js        Loads every demo + its source code (Vite's import.meta.glob)
├── hooks/
│   └── useHashRoute.js Tiny router: the topic id lives in the URL hash (#use-state)
├── layout/             The dashboard UI
│   ├── Sidebar.jsx
│   ├── TopicPage.jsx   The 7-step page layout
│   ├── CodeViewer.jsx
│   ├── DemoFrame.jsx   Reset button + error boundary around every demo
│   ├── RichText.jsx
│   └── WelcomePage.jsx
├── topics/             The TEXT of every topic, one file per section (plain data)
│   ├── index.js
│   ├── fundamentals.js
│   ├── state.js
│   ├── hooks.js
│   ├── lifecycle.js
│   ├── forms.js
│   ├── advanced.js
│   └── architecture.js
└── demos/              The live DEMOS, one file per topic
    ├── fundamentals/
    ├── state/
    ├── hooks/
    ├── lifecycle/
    ├── forms/
    ├── advanced/
    └── architecture/
```

### Adding your own topic

1. Create `src/demos/<section>/MyThingDemo.jsx` with a default-exported component.
   The file name must end in `Demo.jsx`. Helper files can have any name.
2. Add an entry to the matching `src/topics/<section>.js` file:

```js
{
  id: 'my-thing',                      // used in the URL: #my-thing
  title: 'My thing',
  demo: 'section/MyThingDemo.jsx',
  extraFiles: ['section/helper.js'],   // optional: more files to show as code tabs
  concept: '…', why: '…', tryIt: '…', expected: '…', underTheHood: '…',
  whenToUse: ['…'], mistakes: ['…'],
}
```

Text wrapped in `backticks` inside these strings is shown as code.

## Notes

- **StrictMode** is on (see `src/main.jsx`). In development, React runs effects twice on mount (mount, cleanup, mount) to help you find missing cleanups. That's why some logs show an extra mount at first. Production builds do not do this.
- **Fetching data with useEffect** calls the free public test API `jsonplaceholder.typicode.com`, so it needs an internet connection. Every other demo works offline. The *API integration* demo uses a fake API.
- No router library: a URL-hash router (`useHashRoute`) is enough here. No state libraries: everything uses React's built-in hooks.
"# react_practice" 
