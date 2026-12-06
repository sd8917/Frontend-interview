## Day 1
1. Execution context and call stack

An execution context is the env in which js code is evaluated and executed.

There are three types: 
1. Creation phase
2. Execution phase


`
const a = 10;

function multiply(x) {
  return x * 2;
}

function calculate() {
  return multiply(a);
}

calculate();

`

## Hoisting and Temporal Dead Zone (TDZ)

- The TDZ starts at the beginning of the scope and ends when the declaration is executed.

`
console.log(a);

let a = 1

`

- Hoisting means JavaScript registers declarations in their scope before running any code.

- var is hoisted and initialized with undefined.

## Closure , lexical scoping

`


function closureCreator() {
  let count = 0;

  function close2() {
    count++; // Changed ':' to ';'
    return count;
  }

  return close2; // Added return statement
}

const a =  closureCreator();

console.log(a());

console.log(a());

console.log(a());

`
# Currying

- Currying transforms a function accepting multiple arguments into a sequence of functions accepting individual arguments.

`

const multiply = a => b => c => a * b * c;

console.log(multiply(2)(3)(4)); // 24

`

## Event loop, microtasks and macrotasks

JavaScript executes synchronous code on a single main thread per execution agent. The runtime provides asynchronous capabilities through browser APIs or Node.js facilitie

## Promises and async/await

1. Promise.all :- 

2. Promise.race :- 

3. Promise.allSettled :- 

```
const results = await Promise.allSettled([
  fetchUsers(),
  fetchOrders(),
  fetchPayments()
]);

[
  { status: "fulfilled", value: "Users fetched" },
  { status: "rejected", reason: "Orders API failed" },
  { status: "fulfilled", value: "Revenue fetched" }
]

```

4. Promise.any :-  any success return output

```
const result = await Promise.any([
  Promise.reject("API 1 failed"),
  Promise.resolve("API 2 success"),
  Promise.resolve("API 3 success")
]);

console.log(result);

```

— Practical coding (40 minutes)

```
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// Usage
const search = debounce((query) => {
  console.log("API call:", query);
}, 3000);

search("r");
search("re");
search("react");

```
what is the difference between call stack and event loop

### what is call stack

Call stack is a data structure that is used to keep track of the function calls in a program.

### what is event loop

Event loop is a mechanism that is used to handle asynchronous operations in a program.

## How do you handle garbage collection and memory leaks in React applications

- In production React applications, I prevent memory leaks by implementing proper useEffect cleanup, removing event listeners, clearing timers, cancelling unnecessary API requests, and closing WebSocket and SSE connections.

-For large datasets and real-time dashboards, I limit retained state, use pagination and virtualization, and avoid unbounded caches. 

- When investigating memory issues, I use Chrome DevTools heap snapshots, allocation profiling and retaining-path analysis. I compare memory usage before and after repeated component mount and unmount operations to identify objects that remain unnecessarily reachable. I also use React Profiler to distinguish rendering performance issues from memory-related problems.

## Quick production revision table

- Uncleared timers ::  clearInterval() / clearTimeout()
- Event listener leak :: removeEventListener()

`node --inspect server.js`

## Chrome DevTools vs React DevTools

Chrome DevTools	            React DevTools
Detect memory leaks	        Detect unnecessary re-renders
Inspect heap snapshots	    Inspect component hierarchy
Analyze retained objects	Inspect state and props
Monitor GC activity	Measure rendering duration
Inspect detached DOM nodes	Identify expensive components
Analyze memory allocation	Analyze component commits


## Hook	Memory behavior
useState	Retains component state
useRef	Retains a mutable value across renders
useMemo	Caches a computed value
useCallback	Caches a function reference
useEffect	May create external resources requiring cleanup
React.memo	Can skip unnecessary component rendering


## Controller 

```
useEffect(() => {
  const controller = new AbortController();

  async function fetchUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (!controller.signal.aborted) {
        setUsers(data);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  fetchUsers();

  return () => controller.abort();
}, []);

```

## call, apply, bind

```
function greet(city, country) {
  return `${this.name}, ${city}, ${country}`;
}

const user = { name: "John" };

greet.call(user, "Delhi", "India");

greet.apply(user, ["Delhi", "India"]);

const bound = greet.bind(user, "Delhi");
bound("India");

```

## shallow copy

- not able to copy the nested object


## deep copy 
- able to copy the nesttest object


# ********* DAY2 *****************

## React Internals, Hooks & Lifecycle### 1. Reconciliation :

React uses reconciliation — a diffing algorithm — to efficiently update the DOM when component state or props change.### 2. onci

Reconciliation
Reconciliation is the process React uses to compare the newly returned element tree with the existing tree and determine which components and DOM nodes can be reused.

React primarily considers element type, position and key

1. React FiberFiber is a internal mechanism of react

- It represents components as units of work and enables react schedule more flexibilty.

Before Fiber, reconciliation used a largely synchronous recursive approach. Large rendering operations could block the main thread.

Fiber enables React to:
- Divide rendering into units of work.
- Prioritize urgent updates.
- Pause, resume or abandon interruptible rendering work.
- Reuse previously completed work where possible.
- Support concurrent rendering feature


## Production example: useTransition

```

const [query, setQuery] = useState("");
const [search, setSearch] = useState("");
const [isPending, startTransition] = useTransition();

function handleChange(e) {
  const value = e.target.value;

  setQuery(value); // Urgent update

  startTransition(() => {
    setSearch(value); // Non-urgent update
  });
}

```
- The input remains responsive while React processes lower-priority updates for expensive search results

## Component lifecycle

- Mount - Effect setup after mount
- Upate - Effect setup when depedencies change
- Unmount - Effect cleanup
- Befor DOM update - No direct hook equivalent
- Prevent unneccessary rendering  : react.mmo.

```useEffect(()=>{
    console.log("Effect setup")

    return () =>{
        console.log('Effect cleanup')
    };
},[userId])

```

useState

useRef

```

function SearchInput() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}

```

# Higher-order component

# React.memo vs useMemo vs useCallback

Feature	     React.memo	   useMemo	  useCallback
Memoizes	  Component	    Computed value	   Function reference
Type	   Higher-order component	Hook	Hook
Purpose	  Skip unnecessary renders	Avoid expensive recalculations	Maintain   stable function references
Comparison	Props	Dependencies	Dependencies
Example	   memo(Child)	useMemo(() => calculate(), [])	useCallback(fn, [])

```
import { useState, memo } from "react";

// function Child({ count }: any) {
//     console.log("Child rendered !");
//     return <div>Count: {count}</div>;
// }

const Child = memo(function Child({ count }: any) {
    console.log("Child rendered");

    return <>
        <div>Count: {count}</div>

    </>
});

export default function Parent() {
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);

    console.log("Parent rendered !")

    return (
        <>
            <h1>Count of A : {a}</h1>
            <Child count={a} />
            <button onClick={() => setA(a + 1)}>Update A</button>
            <h1>Count of B : {b}</h1>
            <button onClick={() => setB(b + 1)}>Update B</button>
        </>
    );
}


// Update to

// const Child = memo(function Child({ count }: any) {
//     console.log("Child rendered");
//     return <div>Count: {count}</div>;
// });




```
- note : React.memo() cannot skip the render because the function prop has a new reference

## Remember these three lines:
- React.memo → Avoid unnecessary component rendering.
- useMemo → Avoid unnecessary value recalculation.
- useCallback → Maintain a stable function reference

```

// Memoize a component
const Child = memo(ChildComponent);

// Memoize a calculated value
const total = useMemo(() => calculateTotal(items), [items]);

// Memoize a function reference
const handleClick = useCallback(() => {
    console.log("Clicked");
}, []);

```

- `useCallback` does not prevent JavaScript from creating a function. React returns the previously cached function when the dependencies remain unchanged.

# Understand function reference in JavaScript
const fn1 = () => console.log("Hello");
const fn2 = () => console.log("Hello");

console.log(fn1 === fn2); // false


```

import { useState, memo } from "react";

const Child = memo(function Child({ onIncrement }: any) {
    console.log("Child rendered");

    return (
        <button onClick={onIncrement}>
            Increment Count
        </button>
    );
});

export default function Parent() {
    const [count, setCount] = useState(0);
    const [theme, setTheme] = useState(false);

    console.log("Parent rendered");

    const increment = () => {
        setCount(prev => prev + 1);
    };

    return (
        <>
            <h1>Count: {count}</h1>
            <h2>Theme: {theme ? "Dark" : "Light"}</h2>

            <Child onIncrement={increment} />

            <button onClick={() => setTheme(prev => !prev)}>
                Change Theme
            </button>
        </>
    );
}

```


# Hooks
## useRef
- useRef stores a mutable value that persists across renders without scheduling a re-render when changed.

```

function SearchInput() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}

```
