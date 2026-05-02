import express from "express";
import * as dotenv from "dotenv";

import statsRouter from './routes/stats.js';
import settingsRouter from "./routes/settings.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
});

app.get('/', (req, res) => {
    res.send("Making a GET request");
});

app.post('/', (req, res) => {
    res.send("Making a POST request");
});

app.put('/', (req, res) => {
    res.send("Making a PUT request");
});

app.delete('/', (req, res) => {
    res.send("Making a DELETE request");
});

app.use('/stats', statsRouter);
app.use('/settings', settingsRouter);