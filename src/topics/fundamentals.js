// Text for the "React Fundamentals" section.
// `demo` is a path inside src/demos — that file is rendered live AND shown as code.
// Text between `backticks` is displayed as code.

export default {
  id: 'fundamentals',
  title: 'A. React Fundamentals',
  topics: [
    {
      id: 'components',
      title: 'What is a component?',
      demo: 'fundamentals/ComponentsDemo.jsx',
      concept:
        'A component is a reusable piece of UI. In modern React, a component is simply a JavaScript function that returns what should appear on the screen.',
      why: 'Real apps have thousands of UI elements. Components let you split the UI into small, independent pieces you can build, test, and reuse separately — instead of one giant HTML file.',
      tryIt: 'Click "Add a Greeting" a few times.',
      expected: 'A new Greeting box appears on each click. Each one comes from the same `Greeting` function.',
      underTheHood:
        'When React sees `<Greeting />`, it calls your `Greeting` function and uses the returned JSX to build the page. Each `<Greeting />` tag is a separate instance of that component.',
      whenToUse: [
        'Whenever a piece of UI repeats (cards, buttons, list items).',
        'When a section of a page gets too big to read comfortably.',
        'When a piece of UI has its own job (a navbar, a search box, a modal).',
      ],
      mistakes: [
        'Starting a component name with a lowercase letter: `<greeting />` is treated as an HTML tag, not your component.',
        'Defining a component inside another component. It gets re-created on every render and loses its state. Define components at the top level of the file.',
        'Making components too big. If a component does many things, split it.',
      ],
    },
    {
      id: 'jsx',
      title: 'JSX',
      demo: 'fundamentals/JsxDemo.jsx',
      concept:
        'JSX is a syntax that lets you write HTML-like markup inside JavaScript. Curly braces `{ }` let you insert any JavaScript expression into that markup.',
      why: 'UI and the logic that drives it (data, conditions, loops) belong together. JSX lets you describe the UI right next to that logic in a readable way.',
      tryIt: 'Type a different name into the input. Try a name longer than 5 letters.',
      expected: 'The greeting and letter count update as you type. The colored tag switches between "short" and "long".',
      underTheHood: [
        'Browsers do not understand JSX. A build tool (Vite) converts it into plain function calls.',
        '`<h3>Hello, {name}!</h3>` becomes roughly `jsx("h3", { children: ["Hello, ", name, "!"] })` — an object describing what to render.',
      ],
      whenToUse: [
        'Every time a component returns UI.',
        'Use `{ }` for values, calculations, function calls, and conditions (ternary).',
      ],
      mistakes: [
        'Writing `class` instead of `className`, or `for` instead of `htmlFor`.',
        'Returning two sibling elements without a wrapper. Wrap them in a `<div>` or a Fragment `<>...</>`.',
        'Putting statements inside `{ }`. `if` and `for` do not work there — use a ternary `? :` or `.map()` instead.',
        'Forgetting to close tags: `<img>` must be `<img />`.',
        'Passing a string to `style`. It must be an object: `style={{ color: "red" }}`.',
      ],
    },
    {
      id: 'functional-components',
      title: 'Functional components',
      demo: 'fundamentals/FunctionalComponentsDemo.jsx',
      concept:
        'A functional component is a JavaScript function that takes one argument — the `props` object — and returns JSX. It can be written as a function declaration or as an arrow function.',
      why: 'Functions are simple and predictable: same props in, same UI out. Together with Hooks, functions can do everything older class components could, with less code.',
      tryIt: 'Click "Show next user".',
      expected: 'The card shows a different user and role. `UserCard` and `RoleBadge` simply re-run with the new props.',
      underTheHood:
        'Every time a component needs to update, React calls the function again with the latest props and state. The function itself does not "live" between renders — React stores state for it.',
      whenToUse: [
        'For all new components. Class components are now mainly found in older code (and in error boundaries).',
        'Pick one style (function declaration or arrow function) and use it consistently.',
      ],
      mistakes: [
        'Forgetting to `return` the JSX (or using `{ }` instead of `( )` in an arrow function body).',
        'Changing props inside the component. Props are read-only.',
        'Doing side effects (like fetching data) directly in the function body. Use `useEffect` or an event handler.',
      ],
    },
    {
      id: 'composition',
      title: 'Component composition',
      demo: 'fundamentals/CompositionDemo.jsx',
      concept:
        'Composition means building complex components by combining simpler ones. A `ProfileCard` is made of an `Avatar`, a `UserInfo` and a `FollowButton`.',
      why: 'Small components are easy to understand and reuse. Composing them lets you build big UIs without big, tangled components.',
      tryIt: 'Click "Follow" on different cards.',
      expected: 'Each card toggles on its own. Every `FollowButton` instance has its own separate state.',
      underTheHood:
        'React builds a tree of components: CompositionDemo → ProfileCard → Avatar / UserInfo / FollowButton. State belongs to a specific position in that tree, which is why each button is independent.',
      whenToUse: [
        'When a component has distinct parts that make sense on their own.',
        'When you notice the same markup in several places.',
      ],
      mistakes: [
        'Splitting too early into dozens of tiny components that are only used once and add no clarity.',
        'Copy-pasting markup instead of extracting a shared component.',
      ],
    },
    {
      id: 'props',
      title: 'Props',
      demo: 'fundamentals/PropsDemo.jsx',
      concept:
        'Props (short for "properties") are the inputs of a component. The parent passes them like HTML attributes, and the child receives them as one object.',
      why: 'Props let one component be reused with different data. They are the main way data flows in React: from parent down to child.',
      tryIt: 'Change the name, the price, or the "In stock" checkbox in the parent controls.',
      expected: 'Both product cards update immediately. The second card uses a different `currency` prop and a calculated price.',
      underTheHood:
        'When the parent re-renders with new values, React calls `ProductCard` again with a new props object. Data only flows one way: parent → child.',
      whenToUse: [
        'To pass data (text, numbers, objects, arrays) to a child.',
        'To pass functions to a child, so it can tell the parent something happened (see "Parent-child communication").',
        'Use default values (`currency = "$"`) for optional props.',
      ],
      mistakes: [
        'Trying to change a prop inside the child (`props.name = "x"`). Props are read-only; the parent must change them.',
        'Passing numbers as strings: `price="10"` is a string, `price={10}` is a number.',
        'Forgetting to destructure, then writing `name` instead of `props.name`.',
      ],
    },
    {
      id: 'children',
      title: 'Children props',
      demo: 'fundamentals/ChildrenDemo.jsx',
      concept:
        '`children` is a special prop that contains whatever you put between a component\'s opening and closing tags.',
      why: 'It lets you build "wrapper" components (cards, panels, modals, layouts) that control the look, while the parent decides what goes inside.',
      tryIt: 'Click the info / success / danger buttons, then the button inside the second panel.',
      expected: 'The Alert\'s border color changes, but its content (the children) stays the same. Panels wrap completely different content.',
      underTheHood:
        '`<Panel title="x">Hello</Panel>` is the same as `<Panel title="x" children="Hello" />`. React just puts the nested content into `props.children`.',
      whenToUse: [
        'Layout and container components: Card, Panel, Modal, Page, Sidebar.',
        'Any component that should "wrap" arbitrary content.',
      ],
      mistakes: [
        'Forgetting to render `{children}` inside the wrapper — the content silently disappears.',
        'Using many specific props (`text1`, `text2`, `buttonText`) when simply accepting `children` would be more flexible.',
      ],
    },
    {
      id: 'conditional-rendering',
      title: 'Conditional rendering',
      demo: 'fundamentals/ConditionalRenderingDemo.jsx',
      concept:
        'Conditional rendering means showing different UI depending on a condition. You use normal JavaScript: `if`, the ternary `? :`, or `&&`.',
      why: 'UIs constantly change based on data: logged in or not, loading or done, empty list or not.',
      tryIt: 'Log in and out. Then add a message and click "Read all (set to 0)".',
      expected: 'With 0 messages, the "Correct" box shows nothing, while the "Buggy" box shows a stray "0".',
      underTheHood:
        'React renders nothing for `null`, `undefined`, `false` and `true`. But `0` and `""` are rendered as text. `0 && something` evaluates to `0`, so a 0 appears on screen.',
      whenToUse: [
        '`if` + early return: when a whole component should look different.',
        'Ternary `a ? b : c`: choose between two pieces of UI.',
        '`&&`: show something or nothing.',
      ],
      mistakes: [
        'Using a number on the left side of `&&` (`{count && ...}`). Use `{count > 0 && ...}`.',
        'Deeply nested ternaries that nobody can read. Use `if` or extract a component instead.',
      ],
    },
    {
      id: 'lists',
      title: 'Rendering lists',
      demo: 'fundamentals/ListsDemo.jsx',
      concept:
        'To show a list, you take an array of data and use `.map()` to turn each item into a JSX element.',
      why: 'Most data comes in lists: products, messages, users. React needs a simple way to turn data into repeated UI.',
      tryIt: 'Add a fruit, then type in the filter box.',
      expected: 'New fruits appear at the bottom. The filter hides items that do not match, and a message appears when nothing matches.',
      underTheHood:
        'JSX can render an array of elements. `fruits.map(...)` returns an array of `<li>` elements, which React renders in order.',
      whenToUse: [
        'Any repeated UI built from data.',
        'Combine with `.filter()` to show a subset and `.sort()` (on a copy!) to reorder.',
      ],
      mistakes: [
        'Forgetting the `key` prop (React warns in the console).',
        'Using `.forEach()` instead of `.map()` — `forEach` returns nothing, so nothing is rendered.',
        'Forgetting to `return` inside a `.map()` callback that uses `{ }`.',
      ],
    },
    {
      id: 'keys',
      title: 'Keys in lists',
      demo: 'fundamentals/KeysDemo.jsx',
      concept:
        'A `key` is a unique, stable identifier you give to each item in a list, so React can tell items apart between renders.',
      why: 'When a list changes (items added, removed, reordered), React uses keys to match old items with new ones — and keep the right state with the right item.',
      tryIt: 'Type a different note into EVERY input in both lists (e.g. "apple note"). Then click "Add item to the TOP".',
      expected: 'In the red list (key = index), your notes now sit next to the wrong fruit. In the green list (key = id), each note stays with its fruit.',
      underTheHood:
        'With index keys, the new item gets key 0 — the same key Apple had. React thinks "item 0 just changed its label" and reuses the old input (with your typed text). With id keys, React sees a brand-new key and inserts a new row.',
      whenToUse: [
        'Always, when rendering lists. Use an id from your data (database id, generated id).',
        'Index as key is only OK if the list never reorders, never filters, and items are never inserted or removed.',
      ],
      mistakes: [
        'Using the array index as key for lists that change.',
        'Using `Math.random()` as key — a new key every render destroys and re-creates every item.',
        'Keys only need to be unique among siblings, not across the whole app.',
      ],
    },
    {
      id: 'events',
      title: 'Event handling',
      demo: 'fundamentals/EventsDemo.jsx',
      concept:
        'You react to user actions by passing a function to an event prop such as `onClick`, `onChange`, `onKeyDown`, or `onMouseEnter`.',
      why: 'Interactivity starts with events: clicks, typing, hovering, submitting. Event handlers are where you update state in response.',
      tryIt: 'Click the button, type in the input, pick a color, hover the box, and click the link.',
      expected: '"Last event" describes each action. The link does not navigate because the handler calls `preventDefault()`.',
      underTheHood:
        'React attaches one listener at the root of the app and dispatches events to your handlers. Your handler receives a "synthetic event" that works the same in every browser.',
      whenToUse: [
        'Pass the function: `onClick={handleClick}`.',
        'Need an argument? Wrap it: `onClick={() => selectColor("red")}`.',
        'Use `event.preventDefault()` for forms and links you handle yourself.',
      ],
      mistakes: [
        'Calling the function instead of passing it: `onClick={handleClick()}` runs immediately on every render.',
        'Using lowercase HTML names: `onclick` instead of `onClick`.',
        'Forgetting `event.preventDefault()` in a form submit handler, so the page reloads.',
      ],
    },
  ],
}
