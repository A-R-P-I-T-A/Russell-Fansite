class MemoryCache {
  constructor() {
    this.cache = new Map();
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    return item.value;
  }

  set(key, value, ttlMs = 600000) { // Default 10 mins (600,000 ms)
    this.cache.set(key, {
      value,
      expiry: Date.now() + ttlMs,
    });
  }

  clear() {
    this.cache.clear();
  }
}

export const cache = new MemoryCache();
