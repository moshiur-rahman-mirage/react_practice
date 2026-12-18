// Text for the "Forms and User Input" section.
export default {
  id: 'forms',
  title: 'E. Forms & User Input',
  topics: [
    {
      id: 'controlled-components',
      title: 'Controlled components',
      demo: 'forms/ControlledDemo.jsx',
      concept:
        'A controlled input gets its value from React state (`value={username}`) and reports every change back through `onChange`. React state is the single source of truth.',
      why: 'When React owns the value, you can show it elsewhere live, transform it as the user types, validate it instantly, and reset it from code.',
      tryIt: 'Type a username with spaces and capital letters. Type more than 20 characters. Click "Clear".',
      expected: 'Spaces disappear, letters become lowercase, input stops at 20 characters, and the URL preview updates live. Clear empties the input.',
      underTheHood:
        'On every keystroke: the browser fires an input event → your `onChange` calls `setUsername` → React re-renders → the input is set to exactly what\'s in state. If you store something different (e.g. lowercase), that\'s what the user sees.',
      whenToUse: [
        'Most forms in React apps.',
        'When you need instant validation, formatting, conditional fields, or a live preview.',
      ],
      mistakes: [
        'Setting `value` without `onChange` → the input becomes read-only (React warns in the console).',
        'Starting with `undefined` and switching to a string → "uncontrolled to controlled" warning. Start with `""`.',
        'Using `value` for checkboxes — they use `checked`.',
      ],
    },
    {
      id: 'uncontrolled-components',
      title: 'Uncontrolled components',
      demo: 'forms/UncontrolledDemo.jsx',
      concept:
        'An uncontrolled input keeps its own value in the DOM, like plain HTML. You give it a starting value with `defaultValue` and read the value only when you need it — through a ref or `FormData`.',
      why: 'Not every form needs React to track each keystroke. For simple forms, letting the browser handle the value means less code.',
      tryIt: 'Change the city and click "Read the value". Change the color/pet and click Submit.',
      expected: 'The green box shows the values you typed — read from the DOM at that moment, not from state.',
      underTheHood:
        'React renders the input once with its default value and then leaves it alone. The typed text lives only in the DOM node. `ref.current.value` and `new FormData(form)` read it straight from the DOM.',
      whenToUse: [
        'Simple forms where you only need the values on submit.',
        'File inputs (`<input type="file" />`) are always uncontrolled.',
        'Integrating with non-React code that manipulates inputs.',
      ],
      mistakes: [
        'Using `value` instead of `defaultValue` → the input becomes controlled (and read-only without onChange).',
        'Expecting the UI to update as the user types — React doesn\'t know about the changes.',
        'Forgetting the `name` attribute when using `FormData`.',
      ],
    },
    {
      id: 'form-submission',
      title: 'Handling form submissions',
      demo: 'forms/FormSubmitDemo.jsx',
      concept:
        'Put an `onSubmit` handler on the `<form>` element, call `event.preventDefault()` to stop the page reload, then use the form values (send them, store them, reset the form).',
      why: 'By default, browsers submit forms by reloading the page. In a React app, you handle the submission in JavaScript instead.',
      tryIt: 'Try submitting empty. Then type feedback, pick a rating, and press Enter or click the button.',
      expected: 'Empty submit is blocked by the browser (`required`). A valid submit shows a thank-you message and clears the form — no page reload.',
      underTheHood:
        'A `<button type="submit">` (the default inside a form) and the Enter key both trigger the form\'s submit event. React calls your `onSubmit` with the event; `preventDefault()` cancels the browser\'s default navigation.',
      whenToUse: [
        'Use `onSubmit` on the form, not `onClick` on the button — you get Enter-key support for free.',
        'Reset fields by setting state back to initial values (controlled) or with `event.target.reset()` (uncontrolled).',
      ],
      mistakes: [
        'Forgetting `event.preventDefault()` → the page reloads and state is lost.',
        'Putting other buttons inside a form without `type="button"` → they also submit the form.',
        'Handling submit only in a button\'s `onClick`, which breaks pressing Enter.',
      ],
    },
    {
      id: 'validation',
      title: 'Input validation',
      demo: 'forms/ValidationDemo.jsx',
      concept:
        'Validation checks that inputs meet rules before accepting them. A simple pattern: a `validate(values)` function returns an `errors` object, and the UI shows each error next to its field.',
      why: 'Users make mistakes. Clear, specific messages near the field help them fix problems before data reaches your server.',
      tryIt: 'Click "Sign up" with an empty form. Then fix each field and watch the errors disappear.',
      expected: 'Errors appear only after the first submit attempt, then update live as you type. When everything is valid, a success message appears.',
      underTheHood:
        'Errors are not stored in state — they are calculated from `values` on every render. That avoids keeping errors and values in sync manually. Only "has the user tried to submit?" is stored.',
      whenToUse: [
        'Any form with rules: required fields, formats, lengths, matching passwords.',
        'Keep rules in a plain function so they are easy to test and reuse.',
        'Always validate on the server too — client validation is for user experience, not security.',
      ],
      mistakes: [
        'Showing errors while the user is still typing the first character.',
        'Storing errors in state and forgetting to update them when values change.',
        'Trusting client-side validation as security.',
      ],
    },
    {
      id: 'multiple-inputs',
      title: 'Handling multiple inputs',
      demo: 'forms/MultipleInputsDemo.jsx',
      concept:
        'Instead of one state variable and one handler per field, store the form in one object and use a single `handleChange` that uses each input\'s `name` attribute as the key.',
      why: 'Forms with many fields would need lots of repetitive code. One generic handler keeps it short.',
      tryIt: 'Fill in every field: text, number, select, radio, checkbox, and textarea.',
      expected: 'The JSON below updates on every change. One `handleChange` function handles all six input types.',
      underTheHood:
        '`[name]: value` is a computed property name: if the input\'s name is "age", it becomes `age: value`. Checkboxes report `checked` (true/false) instead of `value`, so we check the input `type`.',
      whenToUse: [
        'Forms with several fields that are submitted together.',
        'For large or complex forms, a form library can help — but learn this pattern first.',
      ],
      mistakes: [
        'An input\'s `name` that doesn\'t match the state key → the value is saved under the wrong key.',
        'Forgetting `...form` → every other field is wiped.',
        'Number inputs give strings — convert with `Number(value)` when you need math.',
      ],
    },
  ],
}
