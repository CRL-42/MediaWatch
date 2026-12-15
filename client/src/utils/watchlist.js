const STORAGE_KEY = "mediawatch-watchlist";

export function getWatchlist() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Unable to read the MediaWatch watchlist:", error);
    return [];
  }
}

export function addToWatchlist(item) {
  const watchlist = getWatchlist();

  if (
    watchlist.some(
      (saved) =>
        saved.id === item.id && saved.media_type === item.media_type,
    )
  ) {
    return watchlist;
  }

  const updated = [...watchlist, item];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("mediawatch-watchlist-updated"));
  return updated;
}

export function removeFromWatchlist(item) {
  const updated = getWatchlist().filter(
    (saved) =>
      saved.id !== item.id || saved.media_type !== item.media_type,
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("mediawatch-watchlist-updated"));
  return updated;
}
