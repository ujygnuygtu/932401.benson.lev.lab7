const sqlite3 = require('sqlite3');

const db = new sqlite3.Database('./recipes.db', (error) => {
    if (error) {
        console.error('ошибка подключения', error.message);
    }
    else {
        console.log('подключение sqlite3 успешно');
    }
});

const createTable = `
    CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        difficulty TEXT NOT NULL
            CHECK(difficulty IN ('easy', 'medium', 'hard')),
        cooking_time_min INTEGER NOT NULL
            CHECK(cooking_time_min > 0)
    )
`;

db.run(createTable, (error) =>{
    if (error) {
        console.error('ошибка создания таблицы', error.message);
    }
    else{
        console.log('таблица успешно создана')
    };
})

module.exports = db; // позволяет передать db в другой файл

