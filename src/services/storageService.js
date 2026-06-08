export const initializeLocalStorage = (key, defaultValue) => {
  const existing = localStorage.getItem(key);
  if (!existing) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return;
  }

  try {
    const parsed = JSON.parse(existing);
    if (!Array.isArray(parsed) || parsed.length < defaultValue.length) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
    }
  } catch {
    localStorage.setItem(key, JSON.stringify(defaultValue));
  }
};
