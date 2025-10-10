const express = require('express')

const router = require('./routes/song.route')
const cors = require('cors')
const app = express();

app.use(cors()); // Use the cors middleware



app.use(express.json())
app.use('/',router);

module.exports = app;