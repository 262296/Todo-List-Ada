import React, { useState } from 'react';

function Form({ addTodo, filter, setFilter }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="input-container">
        <input 
          type="text" 
          className="todo-input"
          placeholder="Escribí una tarea..." 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
        />
        <button type="submit" className="btn-add" title="Agregar tarea">
          <i className="fa-solid fa-plus"></i>
        </button>
      </div>

      <div className="filter-container">
        <i className="fa-solid fa-filter"></i>
        <select 
          className="filter-select"
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="todas">Todas</option>
          <option value="completadas">Completadas</option>
          <option value="incompletas">Incompletas</option>
        </select>
      </div>
    </form>
  );
}

export default Form;