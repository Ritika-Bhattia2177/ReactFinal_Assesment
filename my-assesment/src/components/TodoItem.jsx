import './TodoItem.css';
function TodoItem({ todo, toggleTodo, deleteTodo}) {
    return(
        <div className="todo">
            <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo._id , !todo.completed)} />

            <span className={todo.completed ? "done" : ""}>
                {todo.title}
            </span>

            <button className="delete" onClick={() => deleteTodo(todo._id)}>❎</button>

        </div>
    )
}

export default TodoItem;