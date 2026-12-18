// Text for the "Component Lifecycle and Effects" section.
export default {
  id: 'lifecycle',
  title: 'D. Lifecycle & Effects',
  topics: [
    {
      id: 'lifecycle',
      title: 'Mount, update, unmount',
      demo: 'lifecycle/LifecycleDemo.jsx',
      concept:
        'Every component goes through three phases: it MOUNTS (appears on screen), UPDATES (re-renders with new props or state) any number of times, and UNMOUNTS (is removed). With hooks, you react to these phases using `useEffect`.',
      why: 'Some work must happen at specific moments: start a subscription when a component appears, update something when a prop changes, stop it when the component goes away.',
      tryIt: 'Click "Change name" a few times, then "Unmount Profile", then "Mount Profile".',
      expected: 'Name changes log 🟡. Unmounting logs 🔴, mounting logs 🟢 again. On first load in development you\'ll see 🟢 🔴 🟢 — that\'s StrictMode testing your cleanup, not a bug.',
      underTheHood: [
        'Mount: React calls your function, puts the result in the DOM, then runs your effects.',
        'Update: React calls your function again, updates only the changed DOM parts, then re-runs effects whose dependencies changed (cleanup first).',
        'Unmount: React removes the DOM and runs every cleanup function.',
      ],
      whenToUse: [
        '`useEffect(fn, [])` → on mount (cleanup → on unmount).',
        '`useEffect(fn, [value])` → on mount and whenever `value` changes.',
        'Think "what should stay in sync with what?" rather than "what happens at mount time?".',
      ],
      mistakes: [
        'Panicking about effects running twice in development. StrictMode does this on purpose; production runs them once.',
        'Putting mount logic directly in the component body — it would run on every render.',
        'Forgetting that state is lost when a component unmounts.',
      ],
    },
    {
      id: 'dependency-array',
      title: 'useEffect dependency array',
      demo: 'lifecycle/DependencyArrayDemo.jsx',
      concept:
        'The second argument of `useEffect` controls WHEN it runs: no array = after every render; `[]` = only after mount; `[a, b]` = after mount and whenever `a` or `b` changes.',
      why: 'Running every effect after every render would be wasteful or even wrong (re-subscribing, re-fetching). The dependency array tells React exactly what the effect depends on.',
      tryIt: 'Click "count + 1" a few times. Then type some letters in the input.',
      expected: 'Clicking logs "no array" AND "[count]". Typing logs only "no array" (count didn\'t change). "[]" only appears at mount.',
      underTheHood:
        'After each render, React compares each dependency to its value from the previous render using `Object.is`. If nothing changed, the effect is skipped. Objects and functions created during render are "new" every time, so they always count as changed.',
      whenToUse: [
        'Include every prop, state, or variable from the component that the effect reads.',
        'Use `[]` only when the effect truly uses nothing from the component.',
        'Omitting the array is rarely what you want.',
      ],
      mistakes: [
        'Leaving out dependencies to "make it run less" — the effect then uses stale values.',
        'Putting an object or function created during render in the array → effect runs every render.',
        'Setting state in an effect with no array → infinite render loop.',
      ],
    },
    {
      id: 'cleanup',
      title: 'Cleanup functions',
      demo: 'lifecycle/CleanupDemo.jsx',
      concept:
        'An effect can return a function. React calls this cleanup function before running the effect again, and when the component unmounts. It undoes what the effect set up.',
      why: 'Timers, listeners, and subscriptions keep running even after the component is gone, unless you stop them. Leaks cause bugs, wasted work, and duplicate handlers.',
      tryIt: 'Pause and resume the stopwatch. Then unmount and mount it.',
      expected: 'Every "started" is followed by a "clearInterval (cleanup)" when you pause or unmount. The timer never runs twice at once.',
      underTheHood:
        'React remembers the cleanup returned by the last effect run. Before the next run (dependency changed) or on unmount, it calls that cleanup — always with the values from the render that created it.',
      whenToUse: [
        '`setInterval` / `setTimeout` → `clearInterval` / `clearTimeout`.',
        '`addEventListener` → `removeEventListener`.',
        'Subscriptions and connections (WebSocket, chat) → unsubscribe/disconnect.',
        'Data fetching → ignore or abort outdated requests.',
      ],
      mistakes: [
        'Not returning a cleanup for an interval → several intervals run at the same time.',
        'Calling the cleanup instead of returning it: `return clearInterval(id)` runs immediately.',
        'Removing a different function than the one added (`removeEventListener` needs the exact same function).',
      ],
    },
    {
      id: 'fetching-data',
      title: 'Fetching data with useEffect',
      demo: 'lifecycle/FetchingDataDemo.jsx',
      concept:
        'To load data when a component appears (or when an id changes), start the request inside `useEffect` and store the result, the loading flag, and any error in state.',
      why: 'Fetching is a side effect, so it can\'t run during render. The effect also lets you re-fetch when inputs change and ignore outdated responses.',
      tryIt: 'Switch between user ids quickly. Then tick "Use a broken URL". (Needs an internet connection.)',
      expected: 'A loading message appears, then the user card. With the broken URL, an error message shows instead. Fast switching never shows the wrong user.',
      underTheHood:
        'Each time `userId` changes, the old effect\'s cleanup sets `ignore = true`, so its late response is thrown away. Only the latest request can update state, which prevents "race conditions".',
      whenToUse: [
        'Learning and small apps: fetching in an effect is fine.',
        'Larger apps usually use a data library (TanStack Query, SWR) or a framework loader, which add caching and retries.',
        'Move the fetch logic into a custom hook (see "API integration") to keep components clean.',
      ],
      mistakes: [
        'Making the effect function itself `async` — effects must return nothing or a cleanup. Call an async function inside instead.',
        'Not handling the loading and error states.',
        'Forgetting that `fetch` does not reject on 404/500 — check `response.ok`.',
        'Missing the ignore/abort cleanup → an old response overwrites a newer one.',
      ],
    },
  ],
}
