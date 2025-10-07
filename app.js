const express = require ('express');
const cors = require('cors');
const connectDB = require('./server/controllers/models/db');
connectDB();

require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const route = require('./server/routes/movieRoutes');
app.use('/', route);

app.listen(port, () => console.log(`Listening on port ${port}`));
