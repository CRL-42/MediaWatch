export async function getWatchlist(userId) {
  const params = new URLSearchParams({ userId: String(userId) });
  const response = await fetch(`/api/watchlists?${params.toString()}`);
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "Unable to load watchlist");
  }

  return payload.data;
}

export async function addToWatchlist(item, userId) {
  const response = await fetch("/api/items/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...item, userId }),
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "Unable to add item");
  }

  window.dispatchEvent(new Event("mediawatch-watchlist-updated"));
  return payload.data;
}

export async function removeFromWatchlist(item, userId) {
  const params = new URLSearchParams({ userId: String(userId) });
  const response = await fetch(`/api/watchlists/${item.watchlistId}?${params.toString()}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Unable to remove item");
  }

  window.dispatchEvent(new Event("mediawatch-watchlist-updated"));
}
