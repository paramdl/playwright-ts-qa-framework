import { test, expect } from '../../src/fixtures/test';
import { buildBooking } from '../../src/data/booking';

test.describe('API: health and contract', () => {
  test('health check responds @smoke', async ({ request }) => {
    const res = await request.get('/ping');
    expect(res.status()).toBe(201);
  });

  test('booking endpoints return JSON @regression', async ({ bookings }) => {
    const created = await bookings.create(buildBooking());
    expect(created.headers()['content-type']).toContain('application/json');

    const { bookingid } = await created.json();
    const read = await bookings.get(bookingid);
    expect(read.headers()['content-type']).toContain('application/json');

    const list = await bookings.list();
    expect(list.headers()['content-type']).toContain('application/json');
    expect(Array.isArray(await list.json())).toBe(true);
  });

  test('search with no matches returns an empty list, not an error @regression', async ({ bookings }) => {
    const res = await bookings.list({ firstname: `nobody-${Date.now()}` });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual([]);
  });
});
