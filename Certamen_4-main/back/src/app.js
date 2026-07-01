const express = require('express');
const cors = require('cors');
const path = require('path');
const logger = require('./middlewares/logger');
const peliculasRouter = require('./routes/peliculas');
 
const app = express();
 
app.use(express.json());
app.use(cors());
app.use(logger);
app.use('/img', express.static(path.join(__dirname, 'img')));
app.use('/peliculas', peliculasRouter);
 
const PORT = 4000;
app.listen(PORT, () => {
  console.log('Server start on PORT: ', PORT);
});
 