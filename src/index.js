const express = require('express');
const app = express();
const PORT = 3000;

// Import routers
const postRouter = require('./routes/posts.routes');
const userRouter = require('./routes/users.routes');

// Welcome route
app.get('/', (req, res) => {
  res.send('Welcome to the Blogify API!');
});

// Mount routers
app.use('/api/v1/posts', postRouter);
app.use('/api/v1/users', userRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
