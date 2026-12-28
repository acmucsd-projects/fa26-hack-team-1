const mongoose = require('mongoose');

const daysOfWeek = [
    'Mon', 'Tue', 'Wed', 'Thu',
    'Fri', 'Sat', 'Sun'
];

const classTypes = [
    'Lecture', 'Discussion', 'Lab'
];

const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

function isEndAfterStart(value) {
    return value > this.start;
}

const classSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        trim: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        required: false,
        trim: true
    },

    type: {
        type: String,
        required: true,
        enum: classTypes
    },

    days: {
        type: [{
            type: String,
            enum: daysOfWeek,
            required: true
        }],
        required: true,
        validate: {
            validator: (arr) => Array.isArray(arr) && arr.length > 0,
            message: 'A class must meet on at least one day'
        }
    },

    start: {
        type: String,
        required: true,
        match: [timePattern, 'Time must be in HH:MM format']
    },

    end: {
        type: String,
        required: true,
        match: [timePattern, 'Time must be in HH:MM format'],
        validate: {
            validator: isEndAfterStart,
            message: 'End time must be after start time'
        }
    },
});

const busyTimeSchema = new mongoose.Schema({
    label: {
        type: String,
        required: true,
        trim: true
    },
    day: {
        type: String,
        required: true,
        enum: daysOfWeek
    },
    start: {
        type: String,
        required: true,
        match: [timePattern, 'Time must be in HH:MM format']
    },
    end: {
        type: String,
        required: true,
        match: [timePattern, 'Time must be in HH:MM format'],
        validate: {
            validator: isEndAfterStart,
            message: 'End time must be after start time'
        }
    }
});

const scheduleSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    quarter: {
        type: String,
        required: true,
        trim: true,
    },

    classes: {
        type: [classSchema],
        default: []
    },

    busyTimes: {
        type: [busyTimeSchema],
        default: []
    }
});

module.exports = mongoose.model('Schedule', scheduleSchema);