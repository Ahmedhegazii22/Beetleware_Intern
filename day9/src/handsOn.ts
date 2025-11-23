// generic Result<T>
type Result<T> = { ok: true; data: T } | { ok: false; error: string };

// safe map helper
function safeMap<T, U>(arr: T[], fn: (item: T) => U): Result<U[]> {
  try {
    const output = arr.map(fn);
    return { ok: true, data: output };
  } catch (err) {
    return { ok: false, error: "mapping failed" };
  }
}

// safe filter helper
function safeFilter<T>(arr: T[], fn: (item: T) => boolean): Result<T[]> {
  try {
    const output = arr.filter(fn);
    return { ok: true, data: output };
  } catch (err) {
    return { ok: false, error: "filter failed" };
  }
}

// examples
const nums = [1, 2, 3, 4];

console.log(safeMap(nums, (n) => n * 2));
console.log(safeFilter(nums, (n) => n > 2));
