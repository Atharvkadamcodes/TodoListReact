import { useState } from 'react';

function TodoList() {
    let [todos, setTodos] = useState(["Initial todo"]);
    let [newTodo, setNewTodo] = useState("");

    let addTodo = () => {
        setTodos([...todos, newTodo]);
        setNewTodo(""); // Clear the input field after adding the todo
    }

    let updateNewTodo = (event) => {
        console.log(event.target.value);
        setNewTodo(event.target.value);
    }

    let deleteTodo = (index) => {
        const updatedTodos = todos.filter((_, i) => i !== index);
        setTodos(updatedTodos);
    }

    return (
        <div className="todo">
            <input placeholder="Add a new todo..." value={newTodo} onChange={updateNewTodo}/>
            <br />
            <button onClick={addTodo}>Add Task</button>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo} <button onClick={() => deleteTodo(index)}>Delete Todo</button></li>
                ))}
            </ul>
        </div>
    );
} 

export default TodoList;