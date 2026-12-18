// Text for the "React Hooks" section.
export default {
  id: 'hooks',
  title: 'C. React Hooks',
  topics: [
    {
      id: 'use-state',
      title: 'useState',
      demo: 'hooks/UseStateDemo.jsx',
      concept:
        '`useState` adds a piece of memory to a component. It returns a pair: the current value and a function to update it. `const [count, setCount] = useState(0)`.',
      why: 'Problem it solves: components need to remember things (a count, input text, an open/closed flag) and update the screen when those things change.',
      tryIt: 'Click Add, Subtract, and Reset.',
      expected: 'The number changes on every click, and the message below adapts to the current value.',
      underTheHood:
        'On the first render, React stores `0` for this hook. Each `setCount(x)` stores `x` and re-runs `UseStateDemo`. On that run, `useState(0)` ignores the `0` and returns the stored value instead.',
      whenToUse: [
        'Simple, independent values: numbers, strings, booleans, small objects/arrays.',
        'Real-world: a like counter, a form field, a modal\'s open state, a selected tab.',
        'When several values change together in complex ways, consider `useReducer`.',
      ],
      mistakes: [
        'Remember: the initial value is only used on the FIRST render.',
        'Use `setCount(c => c + 1)` when the new value depends on the old one.',
        'Don\'t mutate objects/arrays in state — always pass a new copy.',
        'Each component instance has its own state; two `<Counter />` tags never share it.',
      ],
    },
    {
      id: 'use-effect',
      title: 'useEffect',
      demo: 'hooks/UseEffectDemo.jsx',
      concept:
        '`useEffect` runs code AFTER React has updated the screen. It lets a component sync with something outside React: the document title, timers, subscriptions, network requests.',
      why: 'Problem it solves: rendering must be pure (just calculate UI). Side effects — things that reach outside the component — need a separate, controlled place to run.',
      tryIt: 'Click the counter and watch the browser tab title. Then remove and re-add the timer.',
      expected: 'The tab title follows the count. Removing the timer stops it (cleanup clears the interval). Showing it again restarts from 0.',
      underTheHood: [
        'After each render, React compares the dependency array with the previous render. If any value changed, it runs the previous effect\'s cleanup, then the effect again.',
        'In development, StrictMode runs every effect twice on mount (setup → cleanup → setup) to help you catch missing cleanups.',
      ],
      whenToUse: [
        'Syncing with browser APIs: title, localStorage, event listeners.',
        'Starting timers, subscriptions, or connections — and cleaning them up.',
        'Fetching data when a component appears or when an id changes.',
        'NOT for reacting to user events — put that code in the event handler.',
      ],
      mistakes: [
        'Forgetting the dependency array: the effect runs after every render.',
        'Missing dependencies: the effect uses stale values. List everything the effect reads from props/state.',
        'Forgetting cleanup for intervals and listeners (memory leaks, duplicate handlers).',
        'Using an effect to compute derived values. Just calculate them during render.',
      ],
    },
    {
      id: 'use-ref',
      title: 'useRef',
      demo: 'hooks/UseRefDemo.jsx',
      concept:
        '`useRef` gives you a box (`{ current: value }`) that persists between renders. Changing `ref.current` does NOT trigger a re-render. Its most common use: grabbing a DOM element.',
      why: 'Problem it solves: sometimes you need to touch the DOM directly (focus, scroll, measure) or remember a value (like a timer id) without re-rendering.',
      tryIt: 'Click "Focus the input". Then click "+1 ref" a few times, and then "+1 state" once.',
      expected: 'The input gets focus. "Ref clicks" does not move while you click — it jumps to the real value when the state click causes a re-render.',
      underTheHood:
        'A ref is just a plain object React keeps for you. When you pass `ref={inputRef}` to an element, React sets `inputRef.current` to that DOM node after it is created (and back to `null` when it is removed).',
      whenToUse: [
        'Focusing inputs, scrolling to elements, measuring sizes.',
        'Storing timer or interval ids, previous values, or anything that should not show on screen.',
        'Integrating with non-React libraries that need a DOM node.',
      ],
      mistakes: [
        'Using a ref for data that should be displayed — use state, or the UI will be out of date.',
        'Reading or writing `ref.current` during rendering (this demo does it on purpose to show the stale value). Do it in event handlers and effects.',
        'Accessing `ref.current` before the element exists — it is `null` during the first render.',
      ],
    },
    {
      id: 'use-memo',
      title: 'useMemo',
      demo: 'hooks/UseMemoDemo.jsx',
      concept:
        '`useMemo` caches the result of a calculation between renders. It only recalculates when one of its dependencies changes: `useMemo(() => compute(a), [a])`.',
      why: 'Problem it solves: every render re-runs every line of your component. If one line is slow and its inputs didn\'t change, recalculating is wasted time.',
      tryIt: 'Click "Toggle theme" quickly several times on each side. Then change the number on each side.',
      expected: 'The left theme toggle feels laggy (the slow function re-runs). The right toggle is instant. Changing the number is slow on both sides, because the input really changed.',
      underTheHood:
        'React stores the last result together with its dependencies. On the next render, it compares each dependency with `Object.is`. All equal → return the cached result. Any different → run the function again.',
      whenToUse: [
        'Genuinely slow calculations (filtering/sorting large lists, heavy math).',
        'Keeping an object/array reference stable when it\'s passed to a `memo` child or used as an effect dependency.',
        'Not by default: most calculations are fast enough without it.',
      ],
      mistakes: [
        'Wrapping every cheap calculation in `useMemo` — it adds complexity and its own small cost.',
        'Missing dependencies: the cached value becomes stale.',
        'Using it for side effects. `useMemo` is for pure calculations only; use `useEffect` for side effects.',
      ],
    },
    {
      id: 'use-callback',
      title: 'useCallback',
      demo: 'hooks/UseCallbackDemo.jsx',
      concept:
        '`useCallback` caches a function between renders, so you get the very same function object until its dependencies change. `useCallback(fn, deps)` is like `useMemo(() => fn, deps)`.',
      why: 'Problem it solves: functions declared in a component are re-created on every render. A child wrapped in `memo` sees a "new" function prop and re-renders anyway.',
      tryIt: 'Click "Re-render parent" several times and watch the "Rendered at" times.',
      expected: 'The "Plain function" child updates its time on every click. The "useCallback" child keeps its old time — it was skipped.',
      underTheHood:
        '`memo` compares old and new props with `Object.is`. Two different function objects are never equal, even with identical code. `useCallback` returns the stored function, so the comparison passes.',
      whenToUse: [
        'Passing a callback to a child wrapped in `React.memo`.',
        'When a function is a dependency of `useEffect` or another hook.',
        'Only useful together with something that compares references — otherwise it does nothing helpful.',
      ],
      mistakes: [
        'Using `useCallback` everywhere "for performance" when the child is not memoized.',
        'An empty dependency array for a function that reads state: it will keep seeing the old state. Add the dependencies or use an updater function.',
      ],
    },
    {
      id: 'custom-hooks',
      title: 'Custom hooks',
      demo: 'hooks/CustomHooksDemo.jsx',
      concept:
        'A custom hook is your own function, named `useSomething`, that uses React hooks inside. It packages stateful logic so you can reuse it in many components.',
      why: 'Problem it solves: the same logic (window size, toggles, fetching, form handling) would otherwise be copy-pasted into many components.',
      tryIt: 'Click both toggle buttons. Resize your browser window.',
      expected: 'The two toggles are independent even though they use the same hook. The width updates live while you resize.',
      underTheHood:
        'There is no magic: calling `useToggle()` is just like writing its `useState` call directly inside your component. Each component (and each call) gets its own separate state.',
      whenToUse: [
        'When you notice the same hooks + logic in two or more components.',
        'To give a complex piece of logic a clear name (`useWindowWidth` reads better than 10 lines of effect code).',
      ],
      mistakes: [
        'Not starting the name with `use` — React and linters then can\'t check the Rules of Hooks.',
        'Expecting two components using the same custom hook to share state. They don\'t; use lifted state or Context for sharing.',
        'Making a "hook" that uses no hooks — that\'s just a regular function.',
      ],
    },
    {
      id: 'rules-of-hooks',
      title: 'Rules of Hooks',
      demo: 'hooks/RulesOfHooksDemo.jsx',
      concept:
        'Two rules: (1) call hooks only at the top level of a component or custom hook — never inside conditions, loops, or nested functions; (2) call hooks only from React components or custom hooks.',
      why: 'React does not know hook names. It identifies them by the order they are called. That order must be identical on every render.',
      tryIt: 'Click "Toggle nickname" in the green box. Then click the red box\'s button.',
      expected: 'The green version works. The red version crashes with "Rendered more hooks than during the previous render" — caught by the lab\'s error boundary. Use ↺ Reset demo to recover.',
      underTheHood:
        'React keeps a list of hook states per component: [state #1, state #2, ...]. On each render, the 1st `useState` call reads slot 1, the 2nd reads slot 2, and so on. Skipping a call shifts every slot after it.',
      whenToUse: [
        'Always. Put every hook call at the top of the component, before any early `return`.',
        'Need a condition? Put it INSIDE the hook (e.g. inside the effect), not around it.',
        'Install `eslint-plugin-react-hooks` in real projects to catch violations automatically.',
      ],
      mistakes: [
        'An early `return` before some hook calls.',
        'Calling hooks inside event handlers or `.map()` callbacks.',
        'Calling a hook from a regular (non-component, non-hook) function.',
      ],
    },
  ],
}
