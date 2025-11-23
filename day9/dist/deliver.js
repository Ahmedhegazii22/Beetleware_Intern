// safe map
export function safeMap(arr, fn) {
    try {
        return { ok: true, data: arr.map(fn) };
    }
    catch (_a) {
        return { ok: false, error: "map failed" };
    }
}
// safe filter
export function safeFilter(arr, fn) {
    try {
        return { ok: true, data: arr.filter(fn) };
    }
    catch (_a) {
        return { ok: false, error: "filter failed" };
    }
}
