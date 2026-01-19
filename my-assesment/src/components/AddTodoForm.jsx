import './AddTodoForm.css';
import { useState } from "react";


function AddTodoForm({ addTodo, loading}) {
    const [text, setText] = useState("");

    const submitHandler = (e) => {
        e.preventDefault();
        if(!text.trim()) return;

        addTodo(text);
        setText("");
    };

return(
    <form onSubmit={submitHandler} className="form">
        <input type="text" placeholder="Enter todo..." value={text} onChange={(e) => setText(e.target.value)} />
        <button disabled={!text.trim() || loading}>{loading ? "Adding..." : "Add"}</button>
    </form> 
);
}

export default AddTodoForm;