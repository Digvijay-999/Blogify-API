const express = require('express');
const router = express.Router();

const usersRouter = require('./users.routes');
const postsRouter = require('./posts.routes');

router.get('/about', (req,res)=>{
    res.send('About page');
});

router.get('/error-test', (req,res,next)=>{
    next(new Error('Internal error'));
});

router.use('/users',usersRouter);
router.use('/posts',postsRouter);

module.exports= router;