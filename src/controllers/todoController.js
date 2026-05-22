// controllers/todoController.js
const Todo = require('../models/todo');

exports.createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title required' });
    }

    const todo = await Todo.create({
      title,
      description,
      userId: req.user.id
    });

    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTodos = async (req, res) => {
  try {
    const { page = 1, search = '' } = req.query;
    const limit = 10;

    let query = {
      title: { $regex: search, $options: 'i' }
    };

    // Restrict for normal users
    if (req.user.role !== 'admin') {
      query.userId = req.user.id;
    }

    const todos = await Todo.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) return res.status(404).json({ message: 'Not found' });

    // Admin can view all
    if (req.user.role === 'admin') {
        return res.json(todo);
    }

    if (todo.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) return res.status(404).json({ message: 'Not found' });

    // Only owner allowed (admin already blocked via middleware)
    if (todo.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    Object.assign(todo, req.body);
    await todo.save();

    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) return res.status(404).json({ message: 'Not found' });

    // Only owner allowed (admin already blocked via middleware)
    if (todo.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await todo.deleteOne();

    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};