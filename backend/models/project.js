
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    domain: {
        type: String,
        required: true
    },

    skills: {
        type: [String],
        required: true
    },

     teamSize: {
        type: Number,
        required: true
    },
    
    createdBy: {
        type: String
    }
});

module.exports = mongoose.model("Project", projectSchema);
