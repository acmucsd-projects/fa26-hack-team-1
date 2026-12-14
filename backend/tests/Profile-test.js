const { test } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const Profile = require('../src/models/Profile')

// use this wherever your schema needs a user's id
const userId = new mongoose.Types.ObjectId()

const good = {
    user: userId,
    firstName: 'Nicholas',
    lastName: 'Jester',
    preferredName: 'Nick',
    year: 'Junior',
    major: 'Computer Science',
    studyPreferences: {
        groupSize: '1-2',
        mode: 'Both',
        environment: ['Quiet', 'Ambient'],
        timesOfDay: ['Morning', 'Mid-Day', 'Afternoon', 'Night']
    }

}


test('good profile is valid', async () => {
  const profile = new Profile(good)
  await profile.validate()
})

test('profile missing a required field is invalid', async () => {
  const { firstName, ...rest } = good
  const profile = new Profile(rest)
  await assert.rejects(profile.validate())
})

test('profile that breaks a rule is invalid', async () => {
  // e.g. a year that isn't one of your choices, or a bio that is too long
  const bad = {...good, year: 'Sixth year'}
  const profile = new Profile(bad)
  await assert.rejects(profile.validate(profile))
})

test('edge case 1: firstName is longer than 70 char', async () => {
  // e.g. a year that isn't one of your choices, or a bio that is too long
  const bad = {...good, firstName: 'NicholascharlesJesterabcdefghijklmnopqrstuvwxyz123456789012345678901234'}
  const profile = new Profile(bad)
  await assert.rejects(profile.validate(profile))
})
test('edge case 2: selected multiple groupSizes', async () => {
  // e.g. a year that isn't one of your choices, or a bio that is too long
  const bad = {...good, 
    studyPreferences: {...good.studyPreferences, groupSize: ['1-2', '3-4']}, 
}
  const profile = new Profile(bad)
  await assert.rejects(profile.validate(profile))
})

// boundaries that should be ACCEPTED
test('firstName of exactly 70 chars is valid', async () => {
  await new Profile({ ...good, firstName: 'a'.repeat(70) }).validate()
})

test('one-letter firstName is valid', async () => {
  await new Profile({ ...good, firstName: 'J' }).validate()
})

// things that should be REJECTED
test('blank firstName is invalid', async () => {
  await assert.rejects(new Profile({ ...good, firstName: '' }).validate())
})

test('firstName of only spaces is invalid', async () => {
  await assert.rejects(new Profile({ ...good, firstName: '   ' }).validate())
})

test('missing user is invalid', async () => {
  const { user, ...rest } = good
  await assert.rejects(new Profile(rest).validate())
})

test('user that is not a real id is invalid', async () => {
  await assert.rejects(new Profile({ ...good, user: 'abc' }).validate())
})

test('mode not in the list is invalid', async () => {
  const studyPreferences = { ...good.studyPreferences, mode: 'Hybrid' }
  await assert.rejects(new Profile({ ...good, studyPreferences }).validate())
})

test('empty timesOfDay is invalid', async () => {
  const studyPreferences = { ...good.studyPreferences, timesOfDay: [] }
  await assert.rejects(new Profile({ ...good, studyPreferences }).validate())
})

test('one bad item in environment is invalid', async () => {
  const studyPreferences = { ...good.studyPreferences, environment: ['Quiet', 'Loud'] }
  await assert.rejects(new Profile({ ...good, studyPreferences }).validate())
})

test('wrong capitalization in year is invalid', async () => {
  await assert.rejects(new Profile({ ...good, year: 'junior' }).validate())
})