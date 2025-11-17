
## 1. What the Event Loop Actually Is

The **JavaScript Event Loop** is the system that decides **when your code runs**, **in what order**, and **how asynchronous tasks are handled**. JavaScript itself is *single‑threaded*, meaning it can execute **only one line at a time**, but the event loop allows it to manage asynchronous behavior without blocking.

The Event Loop works with:

* the **Call Stack**
* the **Memory Heap**
* the **Web APIs / Node APIs**
* the **Task Queue (Macro‑tasks)**
* the **Microtask Queue (Promise Jobs)**

---

## 2. Call Stack

The **Call Stack** is where JavaScript executes code line by line.

* When a function is called → it is pushed onto the stack.
* When it returns → it is popped off.
* If the stack is busy → nothing else runs.

JavaScript can only run **one function at a time** because the call stack is single-threaded.

---

## 3. Memory Heap

The **Heap** is where JavaScript stores objects, arrays, and functions.
It’s just a large free memory area — not ordered like the stack.

---

## 4. Web APIs / Node APIs

These are *environments outside the call stack* where asynchronous operations actually happen.
Examples:

* `setTimeout`
* `DOM events`
* `fetch`
* `Promises`
* `File system` (Node.js)

They run in the browser or Node, **not** inside JavaScript itself.

---

## 5. Task Queue (Macro‑task Queue)

After an asynchronous task finishes (like a completed timer or event), its callback goes into the **Task Queue**.
Examples of macro‑tasks:

* `setTimeout`
* `setInterval`
* `setImmediate` (Node)
* DOM events

The Event Loop checks:

1. Is the call stack empty?
2. If yes → take the first macro‑task and push it to the stack.

Macro‑tasks are processed **after** all microtasks.

---

## 6. Microtask Queue (Promise Job Queue)

This queue has higher priority than macro‑tasks.
It contains:

* `Promise.then()` callbacks
* `catch`
* `finally`
* `queueMicrotask()`
* `MutationObserver` (browser)

**After every single macro‑task**, the event loop empties the microtask queue **completely** before moving on.

---

## 7. How Execution Order Works

The order is always:

1. Run code on the call stack.
2. When the stack is empty → execute **all** microtasks.
3. Then take **one** macro‑task.
4. Repeat.

This is why `Promise.then` always runs before `setTimeout` even if the timeout is `0`.

---

## 8. Timers (`setTimeout`) Are Not Exact

`setTimeout(fn, 0)` does *not* run immediately.
It goes to the **timer system**, waits for the minimum delay, then moves to the **task queue**, and waits for:

* the call stack to empty
* the microtask queue to empty

Only then will it run.

---

## 9. Promises and the Microtask Queue

When a promise resolves:

```js
Promise.resolve().then(() => {})
```

it goes **immediately into the microtask queue**, meaning it will run **before** any macro‑task, even a 0ms timer.

---

## 10. Event Loop Summary

### Execution Priority:

1. **Call Stack** — current running code
2. **Microtask Queue** — Promise callbacks (highest priority)
3. **Task Queue (Macro‑tasks)** — timers, events

### Why important?

Understanding the event loop helps you:

* predict asynchronous behavior
* avoid race conditions
* understand why some code “jumps ahead”
* debug timing issues

