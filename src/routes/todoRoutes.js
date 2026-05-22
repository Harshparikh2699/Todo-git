// routes/todoRoutes.js
const express = require('express');
const {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo
} = require('../controllers/todoController');

const { auth, onlyUser } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(auth);

// Admin + User → can view
router.get('/', getTodos);
router.get('/:id', getTodoById);

// Only normal users → can modify
router.post('/', onlyUser, createTodo);
router.put('/:id', onlyUser, updateTodo);
router.delete('/:id', onlyUser, deleteTodo);

module.exports = router;


// when admin can create / update / delete
// routes/todoRoutes.js
// const express = require('express');
// const {
//   createTodo,
//   getTodos,
//   getTodoById,
//   updateTodo,
//   deleteTodo
// } = require('../controllers/todoController');

// const { auth } = require('../middleware/authMiddleware');

// const router = express.Router();

// router.use(auth);

// router.post('/', createTodo);
// router.get('/', getTodos);
// router.get('/:id', getTodoById);
// router.put('/:id', updateTodo);
// router.delete('/:id', deleteTodo);

// module.exports = router;