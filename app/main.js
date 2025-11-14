import express from 'express';
import cors from 'cors';
import {TaskCreate, TaskUpdate} from './schemas.js';


const PORT = 5000;

const app = express()

app.use(express.json());
app.use(cors());

let tasks = [
    {id : 1, title : "Приготовить ужин", completed : true},
    {id : 2 , title : "Подтвердить заказ", completed : false},
    {id : 3 , title :"Заказать еду", completed : false}

];

let next_id = 4;


app.get('/', (req, res) =>{

    res.json({
        message : "backend started"
    })
});



app.get('/tasks', (req, res) =>  {

    try{

    if (tasks && tasks.length > 0){
        console.log("Список задач", tasks);
    } 
        

    res.status(200).json({
        message : "success",
        tasks : tasks
    })

} catch(error){
    console.error("Ошибка получения всех задач", error)
    res.status(500).json({error:"Ошибка сервера"});

}

});

app.get('/task/:id', (req, res) => {
    try{
        const task_id = parseInt(req.params.id);

        if (isNaN(task_id)){
            return res.status(400).json({error : "Не верный формат ID"})
        }

        const task = tasks.find(t => t.id === task_id);



        if (!task){
            return res.status(404).json({error : "Задача не найдена"});
        }

        res.json(task);
    } 
    catch(error){
        res.status(500).json({error : "Не удалось получить задачу"})
    }

}
)

app.post('/task', (req, res) => {
    try{

        const {error, value} = TaskCreate.validate(req.body);

        if (error){
            return res.status(400).json({error : error.details[0].message})
        }

        const new_task = {
            id : next_id++,
            title: value.title,
            completed : value.completed || false
        };

        tasks.push(new_task)

        res.status(201).json({success : true,
                              task : new_task})

        console.log(`Задача с ID: ${new_task.id} успешно создана`)

    }
    catch(error){
        res.status(500).json({error : "Не удалось создать задачу"})
    }
})

app.patch('/task/:id', (req, res) => {
try{

    const task_id = parseInt(req.params.id)

    if (isNaN(task_id)){
        return res.status(400).json({error : "Не верный формат ID"})
    }

    const {error, value} = TaskUpdate.validate(req.body);
    if (error){
        return res.status(400).json({error : error.details[0].message})

    };

    const task = tasks.find(t => t.id === task_id)

    if(!task){
        return res.status(404).json({error : "Задача не найдена"})
    }

    if (value.title !== undefined) task.title = value.title;
    if (value.completed !== undefined) task.completed = value.completed

    

    res.json(task)

    console.log(`Задача с ID: ${task_id} успешно обновлена`);
}
catch(error){
    res.status(500).json({error : "Ошибка задача не обновлена"})
}

});

app.delete('/task/:id', (req, res) => {

try {
    const task_id = parseInt(req.params.id)

    if (isNaN(task_id)){
        return res.status(400).json({error : "Не верный формат ID"})
    }

    const task_index = tasks.findIndex(t => t.id === task_id);


    if (task_index === -1){
        return res.status(404).json({error: "Индекс не найден",
        deleted : false})
    }



    tasks.splice(task_index, 1)

    res.json({message: "success", deleted: true })
    
    
}catch(error){
    res.status(500).json({error : "Ошибка удаления задачи"})
}

});

app.listen(PORT, console.log("Server starts on port", PORT))

