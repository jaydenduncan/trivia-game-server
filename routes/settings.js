import express from "express";
import * as mysql from "mysql2";
import * as dotenv from "dotenv";
const settingsRouter = express.Router();

dotenv.config();

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "trivia_game"
});

connection.connect();

settingsRouter.use(express.urlencoded({ extended: true }));
settingsRouter.use(express.json());

settingsRouter.get('/', (req, res) => {
    const query = "SELECT * FROM settings;";

    connection.query(query, (err, rows) => {
        if(err) console.log(err.stack);

        res.json(rows);
    });
});

settingsRouter.get('/:id', (req, res) => {
    const id = req.params.id;
    const query = "SELECT * FROM settings WHERE id=?;";

    connection.query(query, id, (err, rows) => {
        if(err) console.log(err.stack);

        res.json(rows);
    });
});

settingsRouter.post('/', (req, res) => {
    const difficulty = req.body.difficulty;
    const game_speed = req.body.game_speed;
    const theme = req.body.theme;
    const query = "INSERT INTO settings (difficulty, game_speed, theme) VALUES (?, ?, ?);";

    connection.query(query, [difficulty, game_speed, theme], (err) => {
        if(err) console.log(err.stack);

        res.send("Settings row inserted!");
    });
});

settingsRouter.put('/:id', (req, res) => {
    const id = req.params.id;
    const difficulty = req.body.difficulty;
    const game_speed = req.body.game_speed;
    const theme = req.body.theme;
    const query1 = "SELECT * FROM settings WHERE id=?;";
    const query2 = "UPDATE settings SET difficulty=?, game_speed=?, theme=? WHERE id=?;";
    let settings;

    connection.query(query1, id, (err, rows) => {
        if(err) console.log(err.stack);

        settings = rows[0];

        connection.query(query2, [difficulty || settings.difficulty, game_speed || settings.game_speed, theme || settings.theme, id], (err) => {
            if(err) console.log(err.stack);

            res.send("Settings row updated!");
        });
    });
});

settingsRouter.delete('/:id', (req, res) => {
    const id = req.params.id;
    const query = "DELETE FROM settings WHERE id=?;";

    connection.query(query, id, (err) => {
        if(err) console.log(err.stack);

        res.send("Settings row deleted!");
    });
});

export default settingsRouter;