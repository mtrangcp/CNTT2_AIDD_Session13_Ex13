import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startServer} from './server-helper.js';

let server;

async function startWithFixedVietnamTime() {
  const code = "import {mock} from 'node:test'; mock.timers.enable({apis:['Date'], now: new Date('2030-07-01T03:00:00Z')});";
  const option = '--import=data:text/javascript,' + encodeURIComponent(code);
  const previous = process.env.NODE_OPTIONS;
  process.env.NODE_OPTIONS = [previous, option].filter(Boolean).join(' ');
  try {
    return await startServer();
  } finally {
    if (previous === undefined) delete process.env.NODE_OPTIONS;
    else process.env.NODE_OPTIONS = previous;
  }
}

before(async () => {
  server = await startWithFixedVietnamTime();
});
after(async () => {
  await server?.stop();
});

async function verifyRejectedMove(roomId, startTime, endTime) {
  const title = 'Đổi giờ kiểm thử phòng ' + roomId;
  const original = {
    roomId, title, owner: 'Nam', date: '2030-07-01', startTime: '14:00', endTime: '15:00',
  };
  const created = await server.api('/api/bookings', {method: 'POST', body: JSON.stringify(original)});
  assert.equal(created.status, 201);
  const list = await server.api('/api/bookings?owner=Nam');
  const booking = list.body.find(row => row.title === title);
  assert.ok(booking);

  const result = await server.api('/api/bookings/' + booking.id + '/reschedule', {
    method: 'PATCH',
    body: JSON.stringify({startTime, endTime}),
  });
  assert.equal(result.status, 409);
  const afterMove = await server.api('/api/bookings?owner=Nam');
  assert.deepEqual(afterMove.body.find(row => row.id === booking.id), booking);
}

test('refuses a new start time before now and preserves the booking', async () => {
  await verifyRejectedMove(1, '09:00', '09:30');
});

test('refuses a new start time equal to now and preserves the booking', async () => {
  await verifyRejectedMove(2, '10:00', '10:30');
});
