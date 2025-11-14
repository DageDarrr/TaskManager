import Joi from 'joi';

const TaskCreate = Joi.object({
    title : Joi.string()
    .min(1)
    .max(100)
    .required(),
    completed : Joi.boolean()
})


const TaskUpdate = Joi.object({
    title : Joi.string()
    .min(1)
    .max(100)
    .optional(),

    completed : Joi.boolean()
    .optional()
}).min(1)

export {TaskCreate, TaskUpdate}