const ITEMS_URL = '/api/items';

async function request(url, options) {
  const response = await fetch(url, options);
  // fetch doesn't throw on 404/500
  if (!response.ok) {
    throw new Error(`The server responded with status ${response.status}.`);
  }
  return response.json();
}

// GET items
export function fetchItems() {
  return request(ITEMS_URL);
}

// POST new item
export function createItem(item) {
  return request(ITEMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
}