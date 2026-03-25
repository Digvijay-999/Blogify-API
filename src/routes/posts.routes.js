const express = require('express');
const router = express.Router();
const {getAllPosts, getPostById, createPost , updatePost, deletePost} = require('../controllers/posts.controller');
// Import controller

// Route uses controller
router.get('/', getAllPosts);
router.get('/:postId', getPostById);
router.post('/', createPost);
router.put('/:postId', updatePost);
router.delete('/:postId', deletePost);

module.exports = router;
