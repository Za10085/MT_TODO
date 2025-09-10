
import React, { useState } from 'react';
import './App.css';

export default function App() {
  // Initial todos
  const [todos, setTodos] = useState([
    { id: 1, title: 'Learn useState', done: false },
    { id: 2, title: 'Build a tiny Todo', done: true }
  ]);
  // Controlled input
  const [newTitle, setNewTitle] = useState('');
  // Unique id counter
  const [nextId, setNextId] = useState(3);

  // Derived counts
  const total = todos.length;
  const completed = todos.filter(t => t.done).length;
  const active = total - completed;

  // Add todo handler
  function addTodo(e) {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const newTodo = { id: nextId, title, done: false };
    setTodos(prev => [newTodo, ...prev]); // immutable add
    setNewTitle(''); // reset input
    setNextId(n => n + 1); // next id
  }

  // Toggle done handler
  function toggleTodo(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  // Delete todo handler
  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div className="container">
      <h1>Todo App</h1>
      {/* Counters */}
      <div className="kpis">
        <div className="kpi"><div className="num">{total}</div><div>Total</div></div>
        <div className="kpi"><div className="num">{active}</div><div>Active</div></div>
        <div className="kpi"><div className="num">{completed}</div><div>Done</div></div>
      </div>

      {/* Add Todo Form */}
      <form onSubmit={addTodo} className="row">
        <div className="input-group">
          <input
            type="text"
            placeholder=" "
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            required
          />
          <span className="input-label">Task</span>
        </div>
        <button type="submit">+</button>
      </form>

      {/* Todo List */}
      <div className="list">
        {todos.length === 0 ? (
          <div>No tasks yet. Add your first one!</div>
        ) : (
          todos.map(todo => (
            <div className="item" key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className={todo.done ? 'done' : ''}>{todo.title}</span>
              </label>
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

