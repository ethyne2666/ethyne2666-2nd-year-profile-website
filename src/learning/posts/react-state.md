## Start with the component
State is data that changes over time and affects what is shown. Keep it in the closest component that needs it.

```tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>Clicked {count}</button>;
}
```

## Lift state up
When two components need the same value, move it to their nearest common parent and pass it down as props.

```tsx
function SearchPage({ items }: { items: string[] }) {
  const [query, setQuery] = useState("");
  const visible = items.filter(i => i.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <input aria-label="Search" value={query} onChange={e => setQuery(e.target.value)} />
      <ul>{visible.map(i => <li key={i}>{i}</li>)}</ul>
    </>
  );
}
```

## Derive what you can
`visible` above is calculated during rendering. Storing it in a second state variable would create a copy that can fall out of date.

## Update from the previous value
State is a snapshot for each render. These two lines behave differently.

```tsx
setCount(count + 1);        // uses the value from this render
setCount(c => c + 1);       // uses the latest queued value
```

Objects and arrays must be replaced, not mutated.

```tsx
setTodos(todos => [...todos, newTodo]);
setUser(user => ({ ...user, name: "Anu" }));
```

## Choose the right tool
| Situation | Tool |
| --- | --- |
| One or two local values | `useState` |
| Several related transitions | `useReducer` |
| Rarely changing global value | Context |
| Server data with caching | TanStack Query |

## Model several transitions with a reducer
When one user action changes several related values, a reducer keeps the rules in one function.

```tsx
type State = { status: "idle" | "saving" | "done" | "error"; message: string };
type Action = { type: "save" } | { type: "ok" } | { type: "fail"; reason: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "save": return { status: "saving", message: "" };
    case "ok": return { status: "done", message: "Saved" };
    case "fail": return { status: "error", message: action.reason };
  }
}
```

A single `status` value prevents impossible combinations, such as "loading" and "failed" both being true. Because the reducer is a plain function, you can test it without rendering anything.

## Reset state with a key
React keeps state while a component stays in the same place in the tree. To start fresh when the subject changes, give it a different `key`, for example `<ProfileForm key={userId} />`. This is simpler and safer than copying props into state inside an effect.

## FAQ
### Why does my state look old right after setting it?
The new value appears in the next render, not in the current one.

### Do I need a state library?
Start with React's own tools and add a library when a clear need appears.
