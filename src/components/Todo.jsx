import React from 'react';

function Todo({ todo, toggleTodo, deleteTodo }) {
  return (
    <div className="todo-item">
      <button 
        onClick={() => toggleTodo(todo.id)} 
        className={`icon-btn ${todo.completed ? 'icon-check' : 'icon-uncheck'}`}
        title="Marcar como completada"
      >
        <i className={todo.completed ? "fa-solid fa-circle-check" : "fa-regular fa-circle"}></i>
      </button>

      <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
        {todo.text}
      </span>

      <button 
        onClick={() => deleteTodo(todo.id)} 
        className="icon-btn icon-delete"
        title="Eliminar tarea"
      >
        <i className="fa-solid fa-trash"></i>
      </button>
    </div>
  );
}

export default Todo;