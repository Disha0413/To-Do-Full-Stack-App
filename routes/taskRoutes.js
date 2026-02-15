const express = require('express');
const router = express.Router();
const {
  getAllTasks, getTaskById, createTask, updateTask, deleteTask,
} = require('../controllers/taskController');
const { validateCreateTask, validateUpdateTask } = require('../middleware/validators');

router.route('/')
  .get(getAllTasks)
  .post(validateCreateTask, createTask);

router.route('/:id')
  .get(getTaskById)
  .patch(validateUpdateTask, updateTask)
  .delete(deleteTask);

module.exports = router;