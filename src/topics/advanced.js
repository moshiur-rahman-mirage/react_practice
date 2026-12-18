// Text for the "Advanced but Important Concepts" section.
export default {
  id: 'advanced',
  title: 'F. Advanced Concepts',
  topics: [
    {
      id: 'prop-drilling',
      title: 'Prop drilling',
      demo: 'advanced/PropDrillingDemo.jsx',
      concept:
        'Prop drilling is passing data through several layers of components that don\'t need it, just so it can reach a deeply nested component that does.',
      why: 'It\'s worth recognizing because it\'s the problem the Context API solves. A little drilling is fine; a lot makes code tedious and fragile.',
      tryIt: 'Change the name in the input.',
      expected: 'The name travels through 3 components (Layout → Sidebar → UserMenu). Only the last one displays it.',
      underTheHood:
        'There\'s nothing special happening — each layer simply receives `user` as a prop and passes it to its child. The cost is in your code: every middle component must know about (and forward) data it doesn\'t use.',
      whenToUse: [
        'Passing props 1–2 levels deep is normal and explicit — prefer it.',
        'If data passes through 3+ layers that don\'t use it, consider Context or restructuring with `children`.',
      ],
      mistakes: [
        'Reaching for Context immediately to avoid passing a prop one or two levels.',
        'Forgetting to forward a prop in one middle layer → `undefined` at the bottom.',
        'Tip: passing JSX as `children` can avoid drilling: the parent renders `<Layout><UserMenu user={user} /></Layout>` directly.',
      ],
    },
    {
      id: 'context',
      title: 'Context API',
      demo: 'advanced/ContextDemo.jsx',
      concept:
        'Context lets a parent make a value available to every component below it, without passing props through each level. Three steps: `createContext`, provide a value with `<MyContext value={...}>`, read it with `useContext(MyContext)`.',
      why: 'Some data is needed by many components at different depths: the theme, the logged-in user, the language. Context avoids prop drilling for this kind of "global-ish" data.',
      tryIt: 'Click "Switch to dark theme".',
      expected: 'The panel AND the buttons switch theme. `Toolbar` sits between them and has no theme props at all.',
      underTheHood:
        'When the provider\'s `value` changes, React re-renders every component that calls `useContext` for that context, no matter how deep. (In React 19 you render `<ThemeContext value>` directly; older code uses `<ThemeContext.Provider value>`.)',
      whenToUse: [
        'Theme, current user, language/locale, app settings.',
        'Combine with `useReducer` for simple app-wide state.',
        'Not for everything: frequently-changing data in context re-renders all consumers.',
      ],
      mistakes: [
        'Using `useContext` in a component that isn\'t inside the provider — you silently get the default value.',
        'Putting all app state in one huge context → everything re-renders on any change. Split contexts by topic.',
        'Using context where simply passing a prop would be clearer.',
      ],
    },
    {
      id: 'use-reducer',
      title: 'useReducer',
      demo: 'advanced/UseReducerDemo.jsx',
      concept:
        '`useReducer` manages state with a reducer function: `(state, action) => newState`. Components describe WHAT happened with `dispatch({ type: "increment" })`, and the reducer decides HOW state changes.',
      why: 'When state has several related values and many ways to change, scattering `setState` calls around gets messy. A reducer puts all the update logic in one testable place.',
      tryIt: 'Change the step to 5, click + and − a few times, then Reset.',
      expected: 'Count moves by the chosen step. The state object below shows exactly what the reducer returned.',
      underTheHood:
        '`dispatch(action)` queues the action. On the next render, React calls `counterReducer(currentState, action)` and uses the returned object as the new state. The reducer must be pure: no side effects, no mutation.',
      whenToUse: [
        'Several pieces of state that change together (forms, carts, wizards, game state).',
        'When the next state depends on the previous state in many different ways.',
        'Simple single values → `useState` is fine.',
      ],
      mistakes: [
        'Mutating state in the reducer (`state.count++`) instead of returning a new object.',
        'Forgetting `...state`, which drops other fields.',
        'Doing side effects (fetching, timers) inside the reducer.',
        'Typos in action types — the `default` case that throws helps catch them.',
      ],
    },
    {
      id: 'react-memo',
      title: 'React.memo',
      demo: 'advanced/ReactMemoDemo.jsx',
      concept:
        '`memo(Component)` returns a version of the component that skips re-rendering when its props are the same as last time.',
      why: 'By default, when a parent re-renders, all its children re-render too — even if their props didn\'t change. For expensive components, skipping that work can make the UI faster.',
      tryIt: 'Click "Unrelated counter" several times. Then type in the name input.',
      expected: 'The counter updates the "Normal" greeting\'s render time but not the memo one. Typing a name updates both (their prop changed).',
      underTheHood:
        'Before re-rendering a memoized component, React compares each old prop with each new prop using `Object.is`. If all are equal, it reuses the previous result. Objects and functions created during render are always "new" — pair memo with `useMemo`/`useCallback` for those.',
      whenToUse: [
        'Components that render often with the same props AND are noticeably slow to render.',
        'Measure first (React DevTools Profiler). Most components are fast enough without memo.',
      ],
      mistakes: [
        'Wrapping every component in `memo` "just in case".',
        'Passing new objects/arrays/functions as props each render, which makes memo useless.',
        'Expecting memo to stop re-renders caused by the component\'s own state or context changes — it doesn\'t.',
      ],
    },
    {
      id: 'fragment',
      title: 'Fragment',
      demo: 'advanced/FragmentDemo.jsx',
      concept:
        'A Fragment groups several elements without adding an extra element to the DOM. Short syntax: `<>...</>`. Long syntax (when you need a key): `<Fragment key={id}>...</Fragment>`.',
      why: 'A component must return one root element. Wrapping in a `<div>` sometimes breaks HTML rules (a `<div>` inside a `<tr>` or `<dl>`) or messes up CSS layouts like flexbox and grid.',
      tryIt: 'Click "Add a term". Open DevTools (Elements tab) and inspect the table and the list.',
      expected: 'New terms appear. In the DOM, `<td>`s sit directly in `<tr>`, and `<dt>`/`<dd>` directly in `<dl>` — no wrapper elements.',
      underTheHood:
        'A Fragment exists only in React\'s tree. When React writes to the DOM, it inserts the Fragment\'s children directly into the parent element.',
      whenToUse: [
        'Returning multiple elements from a component.',
        'Table cells/rows, definition lists, and items inside flex/grid containers.',
        'Use `<Fragment key>` when mapping a list to multiple elements per item.',
      ],
      mistakes: [
        'Adding wrapper `<div>`s everywhere ("div soup") that break layout or HTML validity.',
        'Trying to put a `key` on the short syntax `<>` — it doesn\'t accept props.',
      ],
    },
    {
      id: 'portals',
      title: 'Portals',
      demo: 'advanced/PortalDemo.jsx',
      concept:
        '`createPortal(jsx, domNode)` renders children into a different place in the DOM (usually `document.body`), while keeping them in the same place in the React tree.',
      why: 'Modals, tooltips, and dropdowns must appear on top of everything. If they are rendered inside a container with `overflow: hidden`, `transform`, or a low `z-index`, they get clipped or hidden.',
      tryIt: 'Open the modal without a portal, close it, then open it with a portal. Watch the click counter.',
      expected: 'Without a portal, the overlay is trapped in the small box. With a portal, it covers the whole page. Clicks inside the portal still increase the parent\'s counter.',
      underTheHood:
        'The portal\'s DOM nodes live in `document.body`, but React still treats them as children of `PortalDemo`: they receive context, and events bubble up through React parents, not DOM parents.',
      whenToUse: [
        'Modals and dialogs, tooltips, popovers, dropdown menus, toasts.',
      ],
      mistakes: [
        'Forgetting that events bubble through the React tree: a click in the modal can trigger a parent\'s `onClick`.',
        'Not handling accessibility (focus management, Escape to close) in custom modals — consider the native `<dialog>` element too.',
      ],
    },
    {
      id: 'error-boundaries',
      title: 'Error boundaries',
      demo: 'advanced/ErrorBoundaryDemo.jsx',
      concept:
        'An error boundary is a component that catches JavaScript errors thrown while rendering its children, and shows a fallback UI instead of crashing the whole app.',
      why: 'Without a boundary, one error during rendering unmounts the entire React app — a blank page. Boundaries keep the rest of the UI working.',
      tryIt: 'Click +1 on the left counter until it reaches 3. Then use the right counter. Then click "Try again".',
      expected: 'The left counter is replaced by an error message; the right one keeps working. "Try again" brings the counter back from 0.',
      underTheHood:
        'When a component throws during render, React walks up the tree to the nearest class component with `getDerivedStateFromError`. It renders that boundary\'s fallback, and calls `componentDidCatch` for logging. (This whole lab wraps each demo in a boundary too — see `src/layout/DemoFrame.jsx`.)',
      whenToUse: [
        'Around big sections (routes, widgets, sidebars) so one bug doesn\'t blank the page.',
        'At the top of the app as a last resort "Something went wrong" screen.',
        'In real projects, the small `react-error-boundary` package saves writing the class yourself.',
      ],
      mistakes: [
        'Expecting boundaries to catch errors in event handlers, timers, or async code — they don\'t. Use `try/catch` there.',
        'A single boundary at the top only: any error replaces the whole app.',
        'Trying to write one as a function component (not possible yet).',
      ],
    },
    {
      id: 'lazy-loading',
      title: 'Lazy loading & code splitting',
      demo: 'advanced/LazyLoadingDemo.jsx',
      extraFiles: ['advanced/HeavyChart.jsx'],
      concept:
        'Code splitting breaks your app\'s JavaScript into smaller files. `lazy(() => import("./HeavyChart.jsx"))` creates a component whose code is downloaded only when it\'s first rendered.',
      why: 'Users shouldn\'t download code for pages and features they never open. Smaller initial downloads make the app start faster.',
      tryIt: 'Click "Show chart". Hide it and show it again. (Refresh the page to see the first load again.)',
      expected: 'The first time, a loading message shows for ~1.5s while the code loads. After that it appears instantly — the code is cached.',
      underTheHood:
        'A dynamic `import()` tells Vite to put `HeavyChart.jsx` in its own chunk (run `npm run build` and look in `dist/assets`). `lazy` throws a promise the first time it renders; `<Suspense>` catches it and shows the fallback until the chunk arrives.',
      whenToUse: [
        'Routes/pages: load each page\'s code only when the user visits it.',
        'Big, rarely used features: charts, rich text editors, admin panels, modals.',
      ],
      mistakes: [
        'Calling `lazy()` inside a component — it must be at the top level of the module, or it reloads on every render.',
        'Forgetting a `<Suspense>` boundary above the lazy component.',
        'Lazy loading tiny components: the extra network request costs more than it saves.',
      ],
    },
    {
      id: 'suspense',
      title: 'Suspense',
      demo: 'advanced/SuspenseDemo.jsx',
      concept:
        '`<Suspense fallback={...}>` shows a fallback while something inside it is still loading — lazy code or (in React 19) data read with `use(promise)`.',
      why: 'Instead of every component juggling its own `isLoading` flags, you declare loading UI once, at the boundary of the area that should wait together.',
      tryIt: 'Click "Load another quote" a few times.',
      expected: 'Each click shows "Loading quote…" for ~1.2s, then a random quote.',
      underTheHood:
        'When a component calls `use(promise)` on a pending promise, it "suspends": React stops rendering it and shows the nearest Suspense fallback. When the promise resolves, React tries rendering again — this time `use` returns the value.',
      whenToUse: [
        'Around lazy-loaded components (required).',
        'With frameworks and libraries that support Suspense for data (Next.js, TanStack Query, React Router).',
        'Nest boundaries to control which parts of the page wait together.',
      ],
      mistakes: [
        'Creating the promise inside the component that calls `use()` → a new promise each render, so it never finishes.',
        'One Suspense around the entire app → the whole page blanks for any small load.',
        'Suspense does not catch errors — pair it with an error boundary for failed requests.',
      ],
    },
    {
      id: 'reusable-components',
      title: 'Reusable components',
      demo: 'advanced/ReusableComponentsDemo.jsx',
      concept:
        'A reusable component has a small, clear set of props for what varies (variant, size, title) and uses `children` and `...rest` to stay flexible. Build it once, use it everywhere.',
      why: 'Consistency and less code: change the Button once and every button in the app updates. Bugs are fixed in one place.',
      tryIt: 'Click the like button and the delete button in the cards.',
      expected: 'All buttons come from one `Button` component with different props. Both cards come from one `Card` component with different content.',
      underTheHood:
        '`...rest` collects every prop you didn\'t name (`onClick`, `disabled`, `type`, `aria-*`) and spreads them onto the real `<button>`. So your component supports every native button feature without listing them.',
      whenToUse: [
        'UI pieces that repeat: buttons, inputs, cards, modals, badges.',
        'Wait until you have 2–3 real uses before generalizing — don\'t guess future needs.',
      ],
      mistakes: [
        'Too many props (`isBlue`, `hasBigPadding`, `showIconLeft`...). Prefer a few meaningful options plus `children`.',
        'Not forwarding `...rest`, so users can\'t pass `onClick` or `disabled`.',
        'Building a "reusable" component before there\'s a second use case.',
      ],
    },
  ],
}
