const { test } = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const Schedule = require('../src/models/Schedule');

const userId = new mongoose.Types.ObjectId();

const good = {
    user: userId,
    quarter: 'Winter 2027',
    classes: [
        {
            code: 'CSE 110',
            title: 'Software Engineering',
            type: 'Lecture',
            days: ['Mon', 'Wed', 'Fri'],
            start: '10:00',
            end: '10:50',
            location: 'CENTR 109'
        }
    ],
    busyTimes: [
        {
            label: 'Work',
            day: 'Mon',
            start: '17:00',
            end: '19:00'
        }
    ]
};

test('good schedule is valid', async () => {
    const schedule = new Schedule(good);
    await schedule.validate();
});

test('schedule missing quarter is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.quarter = undefined;

    await assert.rejects(schedule.validate(), /quarter/);
});

test('class type is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.classes[0].type = 'Random';

    await assert.rejects(schedule.validate(), /type/);
});

test('time that is not 24-hour format is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.classes[0].start = '25:00';

    await assert.rejects(schedule.validate(), /start/);
});

test('class ending time is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.classes[0].end = '09:00';

    await assert.rejects(schedule.validate(), /end/);
});

test('schedule missing user is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.user = undefined;

    await assert.rejects(schedule.validate(), /user/);
});

test('class meeting day is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.classes[0].days = ['Mon', 'Random'];

    await assert.rejects(schedule.validate(), /days/);
});

test('class missing meeting days is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.classes[0].days = [];

    await assert.rejects(schedule.validate(), /days/);
});

test('busy time day is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.busyTimes[0].day = 'Random';

    await assert.rejects(schedule.validate(), /day/);
});

test('busy time ending time is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.busyTimes[0].end = '16:00';

    await assert.rejects(schedule.validate(), /end/);
});

test('class with equal start and end times is invalid', async () => {
    const schedule = new Schedule(good);

    schedule.classes[0].end = '10:00';

    await assert.rejects(schedule.validate(), /end/);
});

test('class missing location is valid', async () => {
    const schedule = new Schedule(good);

    schedule.classes[0].location = undefined;

    await schedule.validate();
});

test('busy time on a weekend is valid', async () => {
    const schedule = new Schedule(good);

    schedule.busyTimes[0].day = 'Sun';

    await schedule.validate();
});

test('empty schedule is valid', async () => {
    const schedule = new Schedule(good);

    schedule.classes = [];
    schedule.busyTimes = [];

    await schedule.validate();
});