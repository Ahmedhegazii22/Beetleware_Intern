////////////////////////// Debounce
function debounce(fn, wait) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

///////////////////////// Throttle
function throttle(fn, limit) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= limit) {
      last = now;
      fn.apply(this, args);
    }
  };
}
/////////////////////////////////rAF
function processBigArray(items, processFn, batch = 2000) {
  let i = 0;
  function work() {
    const start = performance.now();
    const end = Math.min(i + batch, items.length);
    for (; i < end; i++) {
      processFn(items[i]);
    }
    if (i < items.length) {
      requestAnimationFrame(work);
    }
  }
  requestAnimationFrame(work);
}
//////////////////////////////////////////////////////////// Convert
// heavy work all at once
function heavyProcess(arr) {
  const start = performance.now();
  for (let i = 0; i < arr.length; i++) {
    // CPU heavy task
    doHeavyWork(arr[i]);
  }
  const end = performance.now();
  console.log("heavyProcess duration", end - start);
}
////////////////////////////////
function heavyProcessChunked(arr, processFn, batch = 1000) {
  let i = 0;
  const startTotal = performance.now();
  function chunk() {
    const frameStart = performance.now();
    const end = Math.min(i + batch, arr.length);
    for (; i < end; i++) {
      processFn(arr[i]);
    }
    const frameEnd = performance.now();
    console.log("frame processed", i, "duration", frameEnd - frameStart);

    if (i < arr.length) {
      requestAnimationFrame(chunk);
    } else {
      console.log("total duration", performance.now() - startTotal);
    }
  }
  requestAnimationFrame(chunk);
}
