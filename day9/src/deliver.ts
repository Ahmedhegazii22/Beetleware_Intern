// Result<T> type
export type Result<T> = { ok: true; data: T } | { ok: false; error: string };

// safe map
export function safeMap<T, U>(arr: T[], fn: (item: T) => U): Result<U[]> {
  try {
    return { ok: true, data: arr.map(fn) };
  } catch {
    return { ok: false, error: "map failed" };
  }
}

// safe filter
export function safeFilter<T>(arr: T[], fn: (item: T) => boolean): Result<T[]> {
  try {
    return { ok: true, data: arr.filter(fn) };
  } catch {
    return { ok: false, error: "filter failed" };
  }
}
