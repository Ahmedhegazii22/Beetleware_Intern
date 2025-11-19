export class HttpClient {
  constructor({ baseURL = "", timeout = 5000, retries = 2 }) {
    this.baseURL = baseURL;
    this.timeout = timeout;
    this.retries = retries;
  }

  async #request(path, options = {}, retries = this.retries) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeout);

    try {
      const res = await fetch(this.baseURL + path, {
        ...options,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          ...(options.headers || {}),
        },
      });

      clearTimeout(timer);

      if (!res.ok) throw new Error(`HTTP Error ${res.status}`);

      return await res.json();
    } catch (err) {
      if (retries === 0) throw err;
      await new Promise((res) => setTimeout(res, 300));
      return this.#request(path, options, retries - 1);
    }
  }

  get(path) {
    return this.#request(path, { method: "GET" });
  }

  post(path, body) {
    return this.#request(path, {
      method: "POST",
      body: JSON.stringify(body),
    });
  }
}
