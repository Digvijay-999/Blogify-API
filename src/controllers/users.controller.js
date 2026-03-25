const { validationResult } = require('express-validator');

const registerUser = (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    res.status(201).json({ message: 'User registeres successfully' });
};

module.exports = {
    registerUser,
};