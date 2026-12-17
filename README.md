# Лабораторная работа №7. Работа с базой данных (SQLite) и CRUD-операции

## Цель работы: 
изучить основы работы с реляционными БД, выполнить CRUD-операции и интегрировать их с Express.

## Предметная область: 
«Рецепты» (ингредиенты и сложность).

## Описание проекта
REST API «Рецепты» на Node.js с базой данных SQLite.
Реализованы операции чтения, создания, обновления, удаления.
Реализована фильтрация по сложности приготовления, а также
сортировка по времени приготовления.

## Использованные технологии: 
Node.js Express.js SQLite3

## Сущность recipes
* id - первичный ключ
* name - название рецепта
* difficulty - сложность рецепта
* cooking_time_min - время приготовления

## Маршруты
* GET /api/recipes - список рецептов
* POST /api/recipes - добавление рецепта
* PUT /api/recipes/:id - обновление рецепта
* DELETE /api/recipes/:id - удаление рецепта

## Как запустить проект
1. Установите Node.js
2. Установите зависимость: 
``` bash
npm install
```
3. Запустите сервер:
``` bash
node server.js
```
4. Перейти по адресу http://localhost:3001/

## Операции CRUD
1. Добавить рецепт
``` bash
curl.exe -X POST http://localhost:3001/api/recipes -H "Content-Type: application/json" -d '{\"name\":\"Паста\",\"difficulty\":\"easy\",\"cooking_time_min\":20}'
```
2. Получить все рецепты
``` bash
curl.exe http://localhost:3001/api/recipes
```
2.1 Получить рецепты только высокой сложности
``` bash
curl.exe "http://localhost:3001/api/recipes?difficulty=hard"
```
3. Изменить рецепт
``` bash
curl.exe -X PUT http://localhost:3001/api/recipes/1 -H "Content-Type: application/json" -d '{\"name\":\"Пицца\",\"difficulty\":\"medium\",\"cooking_time_min\":40}'
```
4. Удалить рецепт
``` bash
curl.exe -X DELETE http://localhost:3001/api/recipes/1
```

