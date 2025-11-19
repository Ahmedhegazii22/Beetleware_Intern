///////////////////// async await

async function getUser() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await res.json();
  console.log(data);
}
getUser();

////////////////////// error handling
async function getUser() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Request failed");

    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log("Error:", err.message);
  } finally {
    console.log("Request finished.");
  }
}
getUser();
////////////////////////////////// AbortController — Cancel requests + timeouts

const controller = new AbortController();

fetch("https://jsonplaceholder.typicode.com/todos", {
  signal: controller.signal,
});

controller.abort(); // cancel the request

////////////////////////Retry + Exponential Backoff
async function fetchWithRetry(url, retries = 3, delay = 300) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Bad response");
    return res;
  } catch (err) {
    if (retries === 0) throw err;

    await new Promise((res) => setTimeout(res, delay));
    return fetchWithRetry(url, retries - 1, delay * 2);
  }
}
