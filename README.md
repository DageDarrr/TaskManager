# Task Manager Backend

# Простой backend сервис для CRUD операций с задачами, использует express и валидацию Joi


# Endpoints

# GET (/) - Проверка работоспособности сервера

# GET (/tasks) - Получение всех задач

# GET (/task/:id) - Получение задачи по ID

# POST (/task) - Создание задачи по схеме {"title" : "...", "completed" : bool}

# Patch (/task/:id) - Обновление задачи по ID. Обновление хотя бы одного поля

# DELETE (/task/:id) - Удаление задачи по ID. Возвращает True/False


# Quick start

1. npm install - Установите зависимости
2. cd app - зайдите в корневую папку проекта
3. npm run dev - запуск


# Examples

http://localhost:5000/task

{
    "title" : "Помыть посуду",
    "completed" : false
}

