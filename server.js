const express = require('express');

const {
    getRecipes,
    createRecipe,
    updateRecipe,
    deleteRecipe
} = require('./recipeModel');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('сервер рецептов работает');
});

app.get('/api/recipes', (req, res) => {
    const difficulty = req.query.difficulty;

    if (
        difficulty &&
        !['easy', 'medium', 'hard'].includes(difficulty)
    ) {
        return res.status(400).json({
            error: 'неизвестная сложность рецепта'
        });
    }

    getRecipes(difficulty, (error, rows) => {
        if (error) {
            return res.status(500).json({
                error: 'ошибка получения рецептов'
            });
        }

        res.json(rows);
    });
});

app.post('/api/recipes', (req, res) => {
    const { name, difficulty, cooking_time_min } = req.body;

    if (
        typeof name !== 'string' ||
        name.trim() === '' ||
        !['easy', 'medium', 'hard'].includes(difficulty) ||
        !Number.isInteger(cooking_time_min) ||
        cooking_time_min <= 0
    ) {
        return res.status(400).json({
            error: 'некорректные данные рецепта'
        });
    }

    createRecipe(
        name.trim(),
        difficulty,
        cooking_time_min,
        (error, id) => {
            if (error) {
                return res.status(500).json({
                    error: 'ошибка добавления рецепта'
                });
            }

            res.status(201).json({
                message: 'рецепт успешно добавлен',
                id: id
            });
        }
    );
});

app.put('/api/recipes/:id', (req, res) => {
    const id = Number(req.params.id);
    const { name, difficulty, cooking_time_min } = req.body;

    if (
        !Number.isInteger(id) ||
        id <= 0 ||
        typeof name !== 'string' ||
        name.trim() === '' ||
        !['easy', 'medium', 'hard'].includes(difficulty) ||
        !Number.isInteger(cooking_time_min) ||
        cooking_time_min <= 0
    ) {
        return res.status(400).json({
            error: 'некорректные данные рецепта'
        });
    }

    updateRecipe(
        id,
        name.trim(),
        difficulty,
        cooking_time_min,
        (error, changes) => {
            if (error) {
                return res.status(500).json({
                    error: 'ошибка обновления рецепта'
                });
            }

            if (changes === 0) {
                return res.status(404).json({
                    error: 'рецепт не найден'
                });
            }

            res.json({
                message: 'рецепт успешно обновлён'
            });
        }
    );
});

app.delete('/api/recipes/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'некорректный ID рецепта'
        });
    }

    deleteRecipe(id, (error, changes) => {
        if (error) {
            return res.status(500).json({
                error: 'ошибка удаления рецепта'
            });
        }

        if (changes === 0) {
            return res.status(404).json({
                error: 'рецепт не найден'
            });
        }

        res.json({
            message: 'рецепт успешно удалён'
        });
    });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});