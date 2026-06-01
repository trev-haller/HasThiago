const Status = require('../models/Status');

exports.getStatus = async (req, res) => {
    try {
        const status = await Status.findOne();
        res.json({ hasfucked: status.hasfucked });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching status' });
    }
};

exports.updateStatus = async (req, res) => {
    const { hasfucked } = req.body;
    try {
        await Status.updateOne({}, { hasfucked });
        res.json({ message: 'Status updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating status' });
    }
};