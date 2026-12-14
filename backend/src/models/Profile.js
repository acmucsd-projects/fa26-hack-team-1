const mongoose = require('mongoose');

const atLeastOne = {
    validator: (arr) => arr.length > 0,
    message: 'Pick at least one',
}

const profileSchema = new mongoose.Schema({
    //user field
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // names
    firstName: {type: String, required: true, trim: true, minLength: 1, maxLength: 70},
    lastName: {type: String, required: true, trim: true, minLength: 1, maxLength: 70},
    preferredName: {type: String, required: false, trim: true, minLength: 1, maxLength: 70},

    year: {
        type: String, 
        required: true, 
        enum: ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Master\'s', 'PhD'],
    },

    major: {type: String, required: true, trim: true, minLength: 3, maxLength: 150},

    studyPreferences: {
        groupSize: {
            type: String,
            required: true,
            enum: ['1-2', '2-4', '4+'],
        },
        mode: {
            type: String,
            required: true,
            enum: ['In person', 'Online', 'Both'],
        },
        environment: {
            type: [{type: String, enum: ['Quiet', 'Bustling', 'Ambient']}],
            validate: atLeastOne,
        },
        timesOfDay: {
            type: [{type: String, enum: ['Early Morning', 'Morning', 'Mid-Day', 'Afternoon', 'Night', 'Late-Night']}],
            validate: atLeastOne,
        }
    }
})
module.exports = mongoose.model('Profile', profileSchema)