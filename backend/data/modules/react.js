module.exports = {
  title: 'React Basics',
  skill: 'React',
  estimatedHours: 20,
  description: 'Build interactive user interfaces with components, props, state, hooks, forms and client-side routing.',
  objectives: [
    'Explain components, JSX and the virtual DOM',
    'Pass data with props and manage it with useState',
    'Render lists, handle events and build controlled forms',
    'Fetch data and run side effects with useEffect',
    'Add pages with React Router and share data with context'
  ],
  practiceTask: 'Build a to-do list app in React with add, complete and delete, filter buttons (All / Active / Done), data loaded from a small API with fetch, and two pages using React Router.',
  referenceUrl: 'https://react.dev/learn',
  content: [
    {
      heading: 'What React is and how JSX works',
      body: `React is a JavaScript library for building user interfaces out of small, reusable pieces called components. You describe what the screen should look like for the current data (declarative style) and React updates the real DOM efficiently. It keeps a lightweight copy of the UI, compares the old and new versions, and changes only the parts that differ.

JSX is the HTML-like syntax used inside JavaScript. It is compiled to normal function calls. The rules: a component returns one root element (or a fragment <>...</>), attributes use camelCase and className instead of class, every tag must be closed, and JavaScript expressions go inside curly braces. A modern project is created with Vite (npm create vite@latest) and started with npm run dev.`,
      code: `function Welcome() {
  const name = "Priya";
  return (
    <div className="card">
      <h1>Hello, {name}</h1>
      <p>You have {2 + 3} new messages.</p>
    </div>
  );
}`
    },
    {
      heading: 'Components and props',
      body: `A component is a JavaScript function whose name starts with a capital letter and which returns JSX. Components can be placed inside other components, which is how a whole app is composed from small parts.

Props are the inputs of a component. They are passed like HTML attributes and received as one object. Props are read-only: a component must never change its own props. The special children prop holds whatever is placed between the opening and closing tags, which is useful for wrappers such as cards and layouts.`,
      code: `function SkillBadge({ name, level }) {
  return <span className="badge">{name} · {level}</span>;
}

function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

<Card title="Skills">
  <SkillBadge name="Java" level="Advanced" />
</Card>`
    },
    {
      heading: 'State with useState',
      body: `State is data that belongs to a component and changes over time. Calling useState returns the current value and a setter function. When you call the setter, React stores the new value and renders the component again.

Never change state directly (count++ or items.push(x)); always call the setter with a new value. For arrays and objects, create a copy with the spread operator. When the new value depends on the old one, pass a function: setCount(c => c + 1). Each instance of a component has its own separate state.`,
      code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Clicked {count} times
    </button>
  );
}

const [items, setItems] = useState([]);
setItems([...items, "new item"]);`
    },
    {
      heading: 'Events and conditional rendering',
      body: `Events are written in camelCase and receive a function: onClick, onChange, onSubmit. Pass the function itself, not the result of calling it. onClick={handle} is correct; onClick={handle()} runs the function immediately during rendering.

To show different UI in different situations use an if statement before the return, a ternary expression (cond ? a : b) or the && operator (cond && <Element />). Remember that && with the number 0 renders the 0, so compare explicitly when needed.`,
      code: `function Notice({ loading, error }) {
  if (loading) return <p>Loading...</p>;
  return (
    <div>
      {error && <p className="error">{error}</p>}
      {!error ? <p>All good</p> : <p>Try again</p>}
    </div>
  );
}`
    },
    {
      heading: 'Rendering lists and keys',
      body: `To show a list, map an array to JSX elements. Every element in the list needs a key prop: a string or number that is unique among its siblings and stays the same for the same item. Keys let React match old and new items so it can update, move and remove them correctly.

Use a stable id from your data as the key. Using the array index is only safe when the list never reorders, inserts or deletes items, otherwise state can end up attached to the wrong row.`,
      code: `function SkillList({ skills }) {
  return (
    <ul>
      {skills.map(skill => (
        <li key={skill.id}>{skill.name}</li>
      ))}
    </ul>
  );
}`
    },
    {
      heading: 'Forms and controlled components',
      body: `In a controlled component the input's value comes from React state, and every keystroke updates that state through onChange. React is then the single source of truth for the form, which makes validation and resetting easy.

For a form with many fields, keep one state object and update a single field with the spread operator. In the submit handler call event.preventDefault() so the browser does not reload the page, then send the data, usually with fetch or axios.`,
      code: `function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <button>Login</button>
    </form>
  );
}`
    },
    {
      heading: 'Side effects with useEffect',
      body: `A side effect is anything that reaches outside the component: fetching data, timers, subscriptions, or changing the document title. useEffect runs your function after React has painted the screen.

The dependency array controls when it runs. An empty array [] runs once after the first render; [userId] runs again whenever userId changes; leaving the array out runs after every render. If the effect starts something that must be stopped, such as a timer or an event listener, return a cleanup function. A very common mistake is updating state inside an effect with no dependency array, which causes an endless loop. Effect functions cannot be async themselves, so define an async function inside and call it.`,
      code: `useEffect(() => {
  async function load() {
    const res = await fetch('/api/students');
    setStudents(await res.json());
  }
  load();
}, []);

useEffect(() => {
  const id = setInterval(refresh, 15000);
  return () => clearInterval(id);
}, []);`
    },
    {
      heading: 'Routing, shared state and project structure',
      body: `React Router adds multiple pages to a single-page app without reloading. BrowserRouter wraps the app, Routes and Route map URLs to components, Link and NavLink create navigation links, useParams reads values such as /students/:id, and useNavigate changes the page from code.

When two components need the same data, lift the state up to their closest common parent and pass it down as props. For data needed all over the app, such as the logged-in user, use Context: create it with createContext, provide a value at the top and read it anywhere with useContext. Keep a tidy structure: components, pages, services (API calls) and context folders.`,
      code: `<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/students/:id" element={<StudentPage />} />
  </Routes>
</BrowserRouter>

function StudentPage() {
  const { id } = useParams();
  return <h1>Student {id}</h1>;
}`
    }
  ],
  quiz: [
    { question: 'What is a React component?', options: ['A function that returns JSX', 'A CSS file for one page', 'A database table', 'A browser plugin'], correctIndex: 0 },
    { question: 'Which JSX attribute is used to set a CSS class?', options: ['class', 'className', 'cssClass', 'style-class'], correctIndex: 1 },
    { question: 'What does the virtual DOM allow React to do?', options: ['Skip writing JavaScript', 'Run without a browser', 'Update only the parts of the real DOM that changed', 'Store data permanently'], correctIndex: 2 },
    { question: 'Which statement about props is true?', options: ['A component can freely change its own props', 'Props are read-only inputs passed from a parent', 'Props can only be strings', 'Props are stored in the browser cache'], correctIndex: 1 },
    { question: 'What does calling the setter returned by useState do?', options: ['Deletes the component', 'Saves the value to localStorage', 'Reloads the whole page', 'Updates the value and triggers a re-render'], correctIndex: 3 },
    { question: 'Which is the correct way to add an item to an array held in state?', options: ['items.push(newItem)', 'items[items.length] = newItem', 'items = items + newItem', 'setItems([...items, newItem])'], correctIndex: 3 },
    { question: 'Why is onClick={handleClick()} usually a bug?', options: ['onClick only accepts strings', 'JSX does not allow parentheses', 'The function runs during rendering instead of on click', 'It makes the button disabled'], correctIndex: 2 },
    { question: 'What is the purpose of the key prop in a list?', options: ['It styles the list item', 'It encrypts the item data', 'It sorts the list alphabetically', 'It helps React identify which items changed, moved or were removed'], correctIndex: 3 },
    { question: 'In a controlled input, where does the displayed value come from?', options: ['From React state', 'From the DOM node itself', 'From the URL', 'From localStorage'], correctIndex: 0 },
    { question: 'When does useEffect(() => { ... }, []) run?', options: ['After every render', 'Before the component mounts', 'Only once, after the first render', 'Only when props change'], correctIndex: 2 },
    { question: 'What is the cleanup function returned from useEffect used for?', options: ['Clearing all state', 'Stopping things like timers or listeners when the component unmounts or the effect re-runs', 'Deleting the component from the file', 'Refreshing the browser'], correctIndex: 1 },
    { question: 'Which React Router hook reads the :id part of a URL like /students/:id?', options: ['useParams', 'useNavigate', 'useState', 'useLocation only'], correctIndex: 0 }
  ],
  passMarkPercent: 60
};
