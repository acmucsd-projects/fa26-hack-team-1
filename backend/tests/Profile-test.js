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
    college: 'UCSD',
    bio: 'I\'m Nick, I love to play soccer, act, and play rocket league',

    contactInfo: {
      instagram: 'nickjesterr',
      discord: 'wormcatcha',
      email: 'nicksoccerlewy@gmail.com'
    },
    pronouns: 'he/him',

    year: 'Junior',
    major: 'Computer Science',
    studyPreferences: {
        groupSize: '1-2',
        mode: 'Both',
        environment: ['Quiet', 'Ambient'],
        timesOfDay: ['Morning', 'Afternoon', 'Evening']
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

//added tests


// required fields
for (const field of ['lastName', 'college', 'year', 'major']) {
  test(`missing ${field} is invalid`, async () => {
    const { [field]: _, ...rest } = good
    await assert.rejects(new Profile(rest).validate())
  })
}

test('missing email is invalid', async () => {
  await assert.rejects(new Profile({ ...good, contactInfo: {} }).validate())
})

test('missing studyPreferences is invalid', async () => {
  const { studyPreferences, ...rest } = good
  await assert.rejects(new Profile(rest).validate())
})

// optional fields
test('profile with no optional fields is valid', async () => {
  const { preferredName, ...rest } = good
  await new Profile(rest).validate()
})

test('instagram and discord are accepted', async () => {
  const contactInfo = { ...good.contactInfo, instagram: 'nick.j', discord: 'nickj' }
  await new Profile({ ...good, contactInfo }).validate()
})

test('valid pronouns are accepted', async () => {
  await new Profile({ ...good, pronouns: 'they/them' }).validate()
})

// trimming
test('names are trimmed', async () => {
  const profile = new Profile({ ...good, firstName: '  Nick  ' })
  await profile.validate()
  assert.strictEqual(profile.firstName, 'Nick')
})

// length limits
test('bio of exactly 250 chars is valid', async () => {
  await new Profile({ ...good, bio: 'a'.repeat(250) }).validate()
})

test('bio over 250 chars is invalid', async () => {
  await assert.rejects(new Profile({ ...good, bio: 'a'.repeat(251) }).validate())
})

test('major under 3 chars is invalid', async () => {
  await assert.rejects(new Profile({ ...good, major: 'CS' }).validate())
})

test('college of 1 char is invalid', async () => {
  await assert.rejects(new Profile({ ...good, college: 'U' }).validate())
})

test('discord of 1 char is invalid', async () => {
  const contactInfo = { ...good.contactInfo, discord: 'a' }
  await assert.rejects(new Profile({ ...good, contactInfo }).validate())
})

test('instagram over 30 chars is invalid', async () => {
  const contactInfo = { ...good.contactInfo, instagram: 'a'.repeat(31) }
  await assert.rejects(new Profile({ ...good, contactInfo }).validate())
})

test('preferredName over 70 chars is invalid', async () => {
  await assert.rejects(new Profile({ ...good, preferredName: 'a'.repeat(71) }).validate())
})

// enums
test("Master's is a valid year", async () => {
  await new Profile({ ...good, year: "Master's" }).validate()
})

test('pronouns not in the list are invalid', async () => {
  await assert.rejects(new Profile({ ...good, pronouns: 'xe/xem' }).validate())
})

test('old groupSize 2-4 is now invalid', async () => {
  const studyPreferences = { ...good.studyPreferences, groupSize: '2-4' }
  await assert.rejects(new Profile({ ...good, studyPreferences }).validate())
})

test('missing environment is invalid', async () => {
  const { environment, ...prefs } = good.studyPreferences
  await assert.rejects(new Profile({ ...good, studyPreferences: prefs }).validate())
})

test('all timesOfDay selected is valid', async () => {
  const timesOfDay = ['Morning', 'Afternoon', 'Evening']
  const studyPreferences = { ...good.studyPreferences, timesOfDay }
  await new Profile({ ...good, studyPreferences }).validate()
})