const { test } = require('node:test')
const assert = require('node:assert')
const User = require('../src/models/User')

test('good ucsd email is valid', async () => {
  const user = new User({email: 'triton@ucsd.edu', passwordHash: 'somehash', username: 'triton'})
  await user.validate()
})

test('capital letters and spaces are cleaned up', async () => {
  const user = new User({ email: ' Triton@UCSD.edu ' , passwordHash: 'somehash', username: 'triton' })
  await user.validate()
  assert.strictEqual(user.email, 'triton@ucsd.edu')
})

test('not a ucsd email is invalid', async () => {
  const user = new User({email: 'triton@gmail.edu', passwordHash: 'somehash', username: 'triton'})
  // the regex checks that the error mentions the field you expected
  await assert.rejects(user.validate(), /email/)
})

test('fake ucsd email is invalid', async () => {
  const user = new User({ email: 'triton@ucsd.edu.com', passwordHash: 'somehash', username: 'triton' })
  await assert.rejects(user.validate(), /email/)
})

test('no email is invalid', async () => {
  const user = new User({passwordHash: 'somehash', username: 'triton'})
  await assert.rejects(user.validate(), /email/)
})

test('email is unique', () => {
  assert.strictEqual(User.schema.path('email').options.unique, true) // Checking schma rules
})

test('passwordHash is hidden by default', () => {
  assert.strictEqual(User.schema.path('passwordHash').options.select, false) // Checking schema rules
})