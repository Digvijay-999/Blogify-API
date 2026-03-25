const express = require('express');
const router = express.Router();
const {body} = require(`express-validator`);

const userController = require('../controllers/users.controller.js');
router.use((req,res,next)=>{
    console.log(`Users router hit:` , req.method,req.originalUrl);
    next();
});

const registrationRules = [
    body('email')
    .isEmail()
    .withMessage('Please provide a valid email'),

    body('password')
    .isLength({min:5})
    .withMessage('Password is short')
];


// Connect the route to the controller.
router.get('/',(req,res)=>{
    res.json({
        message:'Users route is working'
    });
});

router.post('/register', registrationRules , userController.registerUser);

module.exports = router;