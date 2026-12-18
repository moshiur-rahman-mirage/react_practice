// Text for the "React Application Architecture" section.
export default {
  id: 'architecture',
  title: 'G. App Architecture',
  topics: [
    {
      id: 'folder-structure',
      title: 'Folder structure & organization',
      demo: 'architecture/FolderStructureDemo.jsx',
      concept:
        'There is no official React folder structure, but most apps group files by role: `components` (reusable UI), `pages` (screens), `hooks` (shared logic), `api` (server calls), `context` (app-wide state), and `utils` (plain helpers).',
      why: 'A predictable structure means you (and teammates) always know where to find and add code. It also nudges you to keep UI, logic, and data access separate.',
      tryIt: 'Click folders to open them and files to read what they\'re for. Then switch to "This lab".',
      expected: 'The green box describes each selected item. "This lab" shows how this very project is organized.',
      underTheHood:
        'React doesn\'t care where files live — only imports matter. The structure exists purely for humans. (This demo also shows a recursive component: `TreeNode` renders more `TreeNode`s for its children.)',
      whenToUse: [
        'Start flat and simple. Add folders when a folder gets crowded, not before.',
        'One component per file, named like the component (`ProductCard.jsx`).',
        'For bigger apps, group by feature (`features/cart`, `features/auth`), each with its own components and hooks.',
      ],
      mistakes: [
        'Creating a deep folder structure for a 5-file app.',
        'Putting `fetch` calls directly inside many components instead of an `api` layer.',
        'A `utils` folder that becomes a junk drawer — name helpers by what they do.',
      ],
    },
    {
      id: 'parent-child-communication',
      title: 'Parent-child communication',
      demo: 'architecture/ParentChildDemo.jsx',
      concept:
        'Parents talk to children by passing data as props. Children talk to parents by calling a function the parent passed down as a prop (a callback).',
      why: 'React data flows one way: down. Callbacks are how events flow back up, so the component that owns the state stays in charge of changing it.',
      tryIt: 'Edit the parent\'s message. Then type a reply in the child and click "Send up ↑".',
      expected: 'The child shows the parent\'s message live. After sending, the parent shows the child\'s reply.',
      underTheHood:
        'The parent passes its own state setter (`setMessageFromChild`) as `onSendToParent`. When the child calls it, the parent\'s state changes and the parent re-renders — along with the child.',
      whenToUse: [
        'Data down: anything the child needs to display.',
        'Callbacks up: clicks, form submits, selections, "I changed" notifications.',
        'Name callback props `onSomething` (`onSelect`, `onSave`, `onClose`).',
      ],
      mistakes: [
        'Passing `onClick={onSave()}` (calls immediately) instead of `onClick={onSave}`.',
        'Trying to change the parent\'s data directly from the child.',
        'Using refs or global variables to "reach into" another component.',
      ],
    },
    {
      id: 'sharing-logic',
      title: 'Sharing logic with custom hooks',
      demo: 'architecture/SharingLogicDemo.jsx',
      extraFiles: ['architecture/useCounter.js'],
      concept:
        'Put reusable stateful logic in a custom hook in its own file (`useCounter.js`). Different components can then use the same logic with completely different UIs.',
      why: 'Logic and appearance change for different reasons. Separating them means a like button and a quantity picker can share tested counting rules without sharing any markup.',
      tryIt: 'Click the like button. Use the quantity picker, including at its limits (1 and 5). Check the useCounter.js tab.',
      expected: 'Both work independently. The quantity picker\'s buttons disable at the limits — logic provided by the hook.',
      underTheHood:
        'Each call to `useCounter` creates its own `useState` inside the calling component. The hook returns an object of values and functions, which each component uses however it likes.',
      whenToUse: [
        'Logic used by 2+ components: counters, toggles, form handling, fetching, timers.',
        'To shrink a large component: move its logic into `useSomething` next to it.',
      ],
      mistakes: [
        'Putting JSX inside a custom hook — hooks return data and functions; components return UI.',
        'Making a hook too specific to one component, so it can\'t really be reused.',
      ],
    },
    {
      id: 'separating-logic',
      title: 'Separating UI and business logic',
      demo: 'architecture/SeparatingLogicDemo.jsx',
      extraFiles: ['architecture/useCart.js', 'architecture/cartLogic.js'],
      concept:
        'Split code into layers: pure business rules (`cartLogic.js`), state management (`useCart.js`), and UI (`SeparatingLogicDemo.jsx`). Each layer has one job.',
      why: 'Business rules (prices, discounts) can be tested without rendering anything, and the UI can be redesigned without touching the rules.',
      tryIt: 'Add items until the subtotal reaches $50. Remove some. Look at all three file tabs.',
      expected: 'Quantities, subtotal, and the 10% discount update correctly. The UI file contains no calculation logic at all.',
      underTheHood:
        '`useCart` keeps `items` in state and calls pure functions to derive `subtotal`, `discount`, and `total` during render. The component only reads those values and calls `cart.add` / `cart.remove`.',
      whenToUse: [
        'Any non-trivial rules: pricing, permissions, validation, formatting.',
        'When a component file mixes lots of calculations with lots of JSX.',
      ],
      mistakes: [
        'Calculating totals inside JSX in several places (they drift apart).',
        'Storing derived values like `total` in state instead of computing them.',
        'Over-layering tiny components that only show static content.',
      ],
    },
    {
      id: 'api-integration',
      title: 'API integration, loading & error states',
      demo: 'architecture/ApiIntegrationDemo.jsx',
      extraFiles: ['architecture/usePosts.js', 'architecture/postsApi.js'],
      concept:
        'A clean data flow has three layers: an API module (`postsApi.js`) that talks to the server, a hook (`usePosts.js`) that tracks the request status, and a component that renders each status: loading, error, empty, or success.',
      why: 'Network requests are slow and can fail. Users need feedback for every case — and components stay simple when they don\'t contain fetch details.',
      tryIt: 'Pick "error" and click Reload. Click "Try again" after switching back to "normal". Try "empty" too.',
      expected: 'Every request first shows "Loading posts…" for 1 second, then the posts, an error with a retry button, or an empty message.',
      underTheHood:
        '`usePosts` stores a single `status` string instead of separate booleans, so impossible combinations (loading AND error) can\'t happen. `reload` bumps a counter in the effect\'s dependencies, which re-runs the fetch.',
      whenToUse: [
        'Every screen that loads remote data.',
        'Always design all four states: loading, error (with retry), empty, success.',
        'In larger apps, a library like TanStack Query adds caching and retries on top of this same idea.',
      ],
      mistakes: [
        'Only designing the success state — users see a blank screen while loading or on failure.',
        'Calling `fetch` directly in many components with copy-pasted error handling.',
        'Multiple booleans (`isLoading`, `isError`, `isSuccess`) that get out of sync.',
      ],
    },
  ],
}
