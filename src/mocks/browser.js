import { delay, http, HttpResponse } from 'msw';
import { setupWorker } from 'msw/browser';

// fake data for dev
const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 }
];

export const worker = setupWorker(
  http.get('/api/items', async () => {
    await delay(500);
    return HttpResponse.json(items);
  }),
  http.post('/api/items', async ({ request }) => {
    const item = { id: items.length + 1, ...(await request.json()) };
    items.push(item);
    return HttpResponse.json(item, { status: 201 });
  })
);