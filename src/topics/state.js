// Text for the "State Management" section.
export default {
  id: 'state',
  title: 'B. State Management',
  topics: [
    {
      id: 'what-is-state',
      title: 'What is state? (useState)',
      demo: 'state/WhatIsStateDemo.jsx',
      concept:
        'State is data a component remembers between renders. When state changes, React re-renders the component so the screen matches the new data. You create state with `useState`.',
      why: 'A normal variable is reset every time the component function runs, and changing it does not tell React to update the screen. State solves both problems.',
      tryIt: 'Click +1 on both counters. Open the browser console (F12) to see the regular variable.',
      expected: 'The left counter stays at 0 on screen (the console shows the variable changing). The right counter goes up.',
      underTheHood:
        'React stores state outside your function, attached to the component\'s place in the tree. `useState` returns the stored value plus a setter. Calling the setter saves the new value and schedules a re-render, where `useState` returns the new value.',
      whenToUse: [
        'For any data that changes over time AND affects what the user sees: input text, toggles, counters, fetched data.',
        'Not for values you can calculate from other state or props — compute those during render instead.',
      ],
      mistakes: [
        'Using a plain `let` variable for data that should update the UI.',
        'Storing derived data in state (e.g. both `items` and `itemCount`). Just compute `items.length`.',
        'Calling `useState` inside a loop or condition (see "Rules of Hooks").',
      ],
    },
    {
      id: 'updating-state',
      title: 'Updating state',
      demo: 'state/UpdatingStateDemo.jsx',
      concept:
        'You update state by calling its setter. You can pass the next value (`setCount(5)`) or an updater function that receives the previous value (`setCount(c => c + 1)`).',
      why: 'State in a render is a fixed snapshot. When the next value depends on the previous one — especially with several updates in a row — the updater function guarantees you work with the latest value.',
      tryIt: 'Click "+3 (wrong way)", then "+3 (updater function)", then "+1 and read count".',
      expected: 'The wrong way adds only 1. The updater adds 3. The message shows that `count` still has the old value right after calling the setter.',
      underTheHood:
        'React batches all state updates from one event and re-renders once at the end. Updater functions are queued and run in order, each receiving the result of the previous one.',
      whenToUse: [
        'Use `setX(prev => ...)` whenever the new value is calculated from the old one.',
        'Use `setX(value)` when you simply replace the value (e.g. reset to 0, set input text).',
      ],
      mistakes: [
        'Expecting the state variable to change immediately after calling the setter.',
        'Calling `setCount(count + 1)` several times and expecting several increments.',
        'Setting state during render (outside an event or effect) — this causes an infinite loop.',
      ],
    },
    {
      id: 'immutability',
      title: 'State immutability',
      demo: 'state/ImmutabilityDemo.jsx',
      concept:
        'Immutability means you never change state objects or arrays directly. Instead you create a new copy with the change, and pass that copy to the setter.',
      why: 'React decides whether to re-render by checking if the new state is a different object (`old === new`). If you mutate and pass the same object, React thinks nothing changed.',
      tryIt: 'Click "Add (mutate — broken)" two or three times. Then click "Add (new array — correct)".',
      expected: 'The broken button changes nothing on screen. When you click the correct one, ALL the hidden tasks suddenly appear — the array was secretly mutated all along.',
      underTheHood:
        'React uses `Object.is(oldState, newState)` to compare. `tasks.push()` keeps the same array reference, so the check says "equal" and React bails out of the update.',
      whenToUse: [
        'Every time you update an object or array in state.',
        'Use the spread operator `...`, `.map()`, `.filter()`, and `.concat()` to create copies.',
      ],
      mistakes: [
        'Using `push`, `splice`, `sort`, `reverse`, or `obj.prop = x` on state.',
        'Thinking a mutation "worked" because another state update happened to re-render the component.',
      ],
    },
    {
      id: 'objects-in-state',
      title: 'Updating objects in state',
      demo: 'state/ObjectsInStateDemo.jsx',
      concept:
        'To update an object in state, create a new object: copy the old fields with `...spread`, then overwrite the field that changed.',
      why: 'Because of immutability, you can\'t just do `user.name = "x"`. The spread syntax gives you a short way to copy everything else.',
      tryIt: 'Edit the name and the city, then click "Birthday!".',
      expected: 'The JSON below updates live. Changing the name keeps age and address. Changing the city keeps the country.',
      underTheHood:
        'Spread is a shallow copy: `{ ...user }` copies the top-level fields, but `user.address` is still the same inner object. That is why nested changes need their own spread.',
      whenToUse: [
        'Forms and related values that belong together (a user, a product, settings).',
        'If objects get deeply nested, consider flattening the state or using `useReducer`.',
      ],
      mistakes: [
        'Forgetting `...user`, which wipes out every other field.',
        'Only spreading the top level when changing a nested field: `{ ...user, address: { city } }` loses `country`.',
      ],
    },
    {
      id: 'arrays-in-state',
      title: 'Updating arrays in state',
      demo: 'state/ArraysInStateDemo.jsx',
      concept:
        'Arrays in state are updated by creating new arrays: spread to add, `filter` to remove, `map` to update an item.',
      why: 'Lists are everywhere (todos, carts, messages). These three patterns cover almost every list update in React.',
      tryIt: 'Add a todo, tick a checkbox, delete one, and sort the list.',
      expected: 'Every action updates the list correctly. Each action creates a new array.',
      underTheHood:
        '`map` and `filter` always return new arrays, so React sees a new reference and re-renders. Items that didn\'t change are reused as-is, which is efficient.',
      whenToUse: [
        'Add: `[...items, newItem]` (end) or `[newItem, ...items]` (start).',
        'Remove: `items.filter(item => item.id !== id)`.',
        'Update: `items.map(item => item.id === id ? { ...item, done: true } : item)`.',
        'Sort/reverse: copy first — `[...items].sort(...)`.',
      ],
      mistakes: [
        'Calling `items.sort()` directly on state (it mutates).',
        'Updating an item with `item.done = true` inside `map` — that mutates the original object. Return a new object instead.',
      ],
    },
    {
      id: 'lifting-state-up',
      title: 'Lifting state up',
      demo: 'state/LiftingStateUpDemo.jsx',
      concept:
        'Lifting state up means moving state from child components to their closest common parent, then passing it back down as props.',
      why: 'When two components need to stay in sync (only one panel open at a time), neither can own the state alone. The parent becomes the "single source of truth".',
      tryIt: 'Open both "Before" panels. Then click between Panel 1 and Panel 2.',
      expected: 'The "Before" panels can both be open. In the "After" group, opening one panel closes the other.',
      underTheHood:
        'The child turns from "owning" state into being "controlled" by props: it gets `isOpen` (data down) and `onToggle` (event up). The parent re-renders both children when its state changes.',
      whenToUse: [
        'When two or more components need to read or change the same data.',
        'Lift the state only as high as needed: the closest common parent.',
      ],
      mistakes: [
        'Keeping a copy of the same data in two components and trying to sync them with effects.',
        'Lifting state all the way to the top of the app "just in case" — it causes unnecessary re-renders and prop drilling.',
      ],
    },
    {
      id: 'sharing-state',
      title: 'Sharing state between components',
      demo: 'state/SharingStateDemo.jsx',
      concept:
        'Sibling components share state through their parent: the parent holds the state and passes the values (and functions to change them) to each child.',
      why: 'React data flows down. Siblings can\'t pass data to each other directly, so the parent coordinates them.',
      tryIt: 'Add a few products to the cart, then empty it.',
      expected: 'The header badge and the cart summary update together, even though the buttons live in a different component.',
      underTheHood:
        '`ProductList` calls `onAdd`, which updates the parent\'s state. The parent re-renders and passes new props to `Header` and `CartSummary`.',
      whenToUse: [
        'Small to medium groups of components that need the same data.',
        'For data needed by MANY components far apart in the tree, look at the Context API.',
      ],
      mistakes: [
        'Trying to call a function inside a sibling component directly.',
        'Duplicating state in each sibling instead of sharing one source of truth.',
      ],
    },
  ],
}
