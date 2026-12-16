const db = require('./database');

function getRecipes(difficulty, callback) {
    let sql = 'SELECT * FROM recipes';
    let params = [];

    if (difficulty) {
        sql += ' WHERE difficulty = ?';
        params.push(difficulty);
    }

    sql += ' ORDER BY cooking_time_min ASC';

    db.all(sql, params, (error, rows) => {
        callback(error, rows);
    });
}

function createRecipe(name, difficulty, cooking_time_min, callback) {
    const sql = `
        INSERT INTO recipes (name, difficulty, cooking_time_min)
        VALUES (?, ?, ?)
    `;

    db.run(sql, [name, difficulty, cooking_time_min], function(error) {
        if (error) {
            return callback(error);
        }

        callback(null, this.lastID);
    });
}

function updateRecipe(id, name, difficulty, cooking_time_min, callback) {
    const sql = `
        UPDATE recipes
        SET name = ?, difficulty = ?, cooking_time_min = ?
        WHERE id = ?
    `;

    db.run(sql, [name, difficulty, cooking_time_min, id], function(error) {
        if (error) {
            return callback(error);
        }

        callback(null, this.changes);
    });
}

function deleteRecipe(id, callback) {
    const sql = 'DELETE FROM recipes WHERE id = ?';

    db.run(sql, [id], function(error) {
        if (error) {
            return callback(error);
        }

        callback(null, this.changes);
    });
}

module.exports = {
    getRecipes,
    createRecipe,
    updateRecipe,
    deleteRecipe
};
