// Simple localStorage-based auth storage for Supabase client.
// No third-party preview broker; persists session in the browser's localStorage.

export interface PreviewAuthStorage {
  getItem: (key: string) => string | null | Promise<string | null>;
  setItem: (key: string, value: string) => void | Promise<void>;
  removeItem: (key: string) => void | Promise<void>;
}

function safeLocalStorage(): Storage | undefined {
  try {
    const storage = localStorage;
    storage.getItem('__storage_probe__');
    return storage;
  } catch {
    return undefined;
  }
}

export function brokeredPreviewStorage(): PreviewAuthStorage | undefined {
  if (typeof window === 'undefined') return undefined;
  const storage = safeLocalStorage();
  if (!storage) return undefined;

  return {
    getItem: (key) => {
      try { return storage.getItem(key); } catch { return null; }
    },
    setItem: (key, value) => {
      try { storage.setItem(key, value); } catch { /* storage full or blocked */ }
    },
    removeItem: (key) => {
      try { storage.removeItem(key); } catch { /* storage blocked */ }
    },
  };
}
