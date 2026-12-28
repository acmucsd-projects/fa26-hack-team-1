const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const Connection = require('../src/models/Connection');

// Two fake user ids
const brodie = new mongoose.Types.ObjectId();
const deanne = new mongoose.Types.ObjectId();

test('good request', async () => {
  const connection = new Connection({ sender: brodie, recipient: deanne });
  await connection.validate(); // passes if no error is thrown
  assert.equal(connection.status, 'pending');
});

test('no recipient', async () => {
  const connection = new Connection({ sender: brodie });
  await assert.rejects(() => connection.validate());
});

test('wrong status', async () => {
  const connection = new Connection({
    sender: brodie,
    recipient: deanne,
    status: 'ignored',
  });
  await assert.rejects(() => connection.validate());
});

test('request to self', async () => {
  const connection = new Connection({ sender: brodie, recipient: brodie });
  await assert.rejects(() => connection.validate());
});

test('no sender', async () => {
  const connection = new Connection({ recipient: deanne });
  await assert.rejects(() => connection.validate());
});

test('accepted and declined statuses are valid', async () => {
  const accepted = new Connection({
    sender: brodie,
    recipient: deanne,
    status: 'accepted',
  });
  await accepted.validate();

  const declined = new Connection({
    sender: brodie,
    recipient: deanne,
    status: 'declined',
  });
  await declined.validate();
});