const mongoose = require('mongoose');

const statusSchema = new mongoose.Schema({
    hasfucked: {
        type: Boolean,
        required: true,
        default: false
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

const Status = mongoose.model('Status', statusSchema);

module.exports = Status;