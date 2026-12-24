const mongoose = require('mongoose');

const atLeastOne = {
    validator: (arr) => arr.length > 0,
    message: 'Pick at least one',
}

const profileSchema = new mongoose.Schema({
    //user field
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },

    // names
    firstName: {type: String, required: true, trim: true, minLength: 1, maxLength: 70},
    lastName: {type: String, required: true, trim: true, minLength: 1, maxLength: 70},
    preferredName: {type: String, required: false, trim: true, maxLength: 70},
    college: {type: String, required: true, trim: true, minLength: 2, maxLength: 100},
    bio: {type: String, required: false, trim: true, maxLength: 250},
    contactInfo: {
        instagram: {
            type: String,
            required: false,
            trim: true,
            minLength: 1,
            maxLength: 30,
        },
        discord: {
            type: String,
            required: false,
            trim: true,
            minLength: 2,
            maxLength: 32,
        },
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            minLength: 5,
            maxLength: 254,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
        },
    },

    pronouns: {
        type: String,
        required: false,
        enum: ['she/her', 'he/him', 'they/them', 'any pronouns', 'use my name']
    },

    year: {
        type: String, 
        required: true, 
        enum: ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Master\'s', 'PhD'],
    },

    major: {type: String, 
        required: true, 
        trim: true, 
        minLength: 3,
         maxLength: 150
    },

    studyPreferences: {
        groupSize: {
            type: String,
            required: true,
            enum: ['1-2', '3-4', '5+'],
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
            type: [{type: String, enum: ['Morning', 'Afternoon', 'Evening']}],
            validate: atLeastOne,
        }
    }
})
module.exports = mongoose.model('Profile', profileSchema)