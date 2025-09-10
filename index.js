import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import route from './routes/postRout.js';

const app = express();
app.use(bodyParser.json());

const PORT = 5000;
const MONGOURL = 'mongodb://127.0.0.1:27017/test';

mongoose.connect(MONGOURL).
then(() => console.log("connected"))
.catch(error => console.log(error));


app.use('/api', route);

app.listen(PORT)