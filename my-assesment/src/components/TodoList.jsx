import './TodoList.css';
import TodoItem from "./TodoItem";


function TodoList({todos, toggleTodo, deleteTodo}) {
    if (todos.length === 0) {
        return <p>No todos found</p>
    }

return (
    <div>
        {todos.map((todo) => (
            <TodoItem key={todo._id} todo={todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
        ))}
    </div>
)
}

export default TodoList;