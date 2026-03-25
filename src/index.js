require(`dotenv`).config();
const express = require('express');
const app = express();
const cors = require(`cors`);
const port = process.env.PORT || 3000;

// Import routers
// const postRouter = require('./routes/posts.routes');

const mainRouter = require('./routes');
// const userRouter = require('./routes/users.routes');

const {requestLogger,errorHandler} = require('./middleware');
// const requestLogger = require('../middleware/requestlogger');
// const errorHandler = require('../middleware/errorhandler');

const connectDB = require("./config/db");
connectDB();
// Welcome route
app.get('/', (req, res) => {
  res.send('Welcome to the Blogify API!');
});

// Mount routers
// app.use('/api/v1/posts', postRouter);
// app.use('/api/v1/users', userRouter);

app.use(requestLogger);

// app.get(`/about`,(req,res)=>{
//   res.send("welcome");
// });

// app.use(errorHandler);
// app.get(`/error-test`,(req,res)=>{
//   res.send("error");
// })
app.use('/api/v1', mainRouter);
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
