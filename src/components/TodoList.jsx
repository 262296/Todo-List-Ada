import React from 'react';
import Todo from './Todo';

function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <div>
      {todos.length === 0 ? (
        <p className="empty-msg">No hay tareas. ¡Agregá una nueva!</p>
      ) : (
        todos.map((todo) => (
          <Todo 
            key={todo.id} 
            todo={todo} 
            toggleTodo={toggleTodo} 
            deleteTodo={deleteTodo} 
          />
        ))
      )}
    </div>
  );
}

export default TodoList;