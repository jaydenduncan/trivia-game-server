import express from "express";
import * as mysql from "mysql2";
import * as dotenv from "dotenv";
const statsRouter = express.Router();

dotenv.config();

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "trivia_game"
});

connection.connect();

statsRouter.use(express.urlencoded({ extended: true }));
statsRouter.use(express.json());

statsRouter.get('/', (req, res) => {
    const query = "SELECT stats.id, games_played, high_score, longest_streak, categoryId, category FROM stats INNER JOIN categories ON stats.categoryId = categories.id;";

    connection.query(query, (err, rows) => {
        if(err) console.log(err.stack);

        res.json(rows);
    });
});

statsRouter.get('/maxGamesPlayed', (req, res) => {
    const query = "SELECT * FROM stats WHERE games_played=(SELECT MAX(games_played) FROM stats);";

    connection.query(query, (err, rows) => {
        if(err) console.log(err.stack);

        res.json(rows);
    });
});

statsRouter.get('/categories', (req, res) => {
    const query = "SELECT * FROM categories;";

    connection.query(query, (err, rows) => {
        if(err) console.log(err.stack);

        res.json(rows);
    });
});

statsRouter.get('/categories/:category', (req, res) => {
    const category = req.params.category;
    const query = "SELECT * FROM categories WHERE category=?;";

    connection.query(query, category, (err, rows) => {
        if(err) console.log(err.stack);

        res.json(rows);
    });
});

statsRouter.get('/:categoryId', (req, res) => {
    const catId = req.params.categoryId;
    const query = "SELECT * FROM stats WHERE categoryId=?;";

    connection.query(query, catId, (err, rows) => {
        if(err) console.log(err.stack);

        res.json(rows);
    });
});

statsRouter.put('/:categoryId', (req, res) => {
    const catId = req.params.categoryId;
    const games_played = req.body.games_played;
    const high_score = req.body.high_score;
    const longest_streak = req.body.longest_streak;
    let stats;

    const query1 = "SELECT * FROM stats WHERE categoryId=?;";
    const query2 = "UPDATE stats SET games_played=?, high_score=?, longest_streak=? WHERE categoryId=?;";

    connection.query(query1, catId, (err, rows) => {
        if(err) console.log(err.stack);

        stats = rows[0];
        connection.query(query2, [(games_played === undefined) ? stats.games_played : games_played, (high_score === undefined) ? stats.high_score : high_score, (longest_streak === undefined) ? stats.longest_streak : longest_streak, catId], (err) => {
            if(err) console.log(err.stack);

            res.send("Stats row successfully updated!");
        });

    });
});

export default statsRouter;