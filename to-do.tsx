import React, { useState } from "react";

function ToDo() {

    const [tasks, setTask] = useState([{ task: "someti", status: true }, { task: "sometijhgf", status: true }]);
    const [newTask, setNewTask] = useState("");


    function deleteToDo(index: number) {
        setTask(prevTask => prevTask.filter((_, i) => i !== index))
    }

    function addTask() {
        if (newTask.trim() === "") return;

        setTask(prev => [
            ...prev,
            { task: newTask, status: false }
        ])

        setNewTask("");
    }

    function handleInput(event: React.ChangeEvent<HTMLInputElement>) {
        setNewTask(event.target.value);
    }

    function toggleTask(index: number) {
        setTask(prev => prev.map((task, i) =>
            i === index ? { ...task, status: !task.status } : task
        ))
    }

    return (<div className="container">

        <div className="header">
            <h1>Todo App</h1>
        </div>

        <div className="input-container">
            <div className="input-group">
                <input type="text" id="todoInput" placeholder="What needs to be done?" value={newTask} onChange={handleInput} />
                <button onClick={addTask} id="addBtn">Add Task</button>
            </div>
        </div>

        <div className="todo-list" id="todoList">

            {tasks.length === 0 ?
                <div className="empty-state" id="emptyState">
                    <div className="logo">📝</div>
                    <h3>No tasks yet</h3>
                    <p>Add a task above to get started!</p>
                </div>
                :
                <div>
                    <div>
                        {tasks.map((task, index) =>
                            <div className={`todo-item ${task.status ? 'completed' : ''}`}>
                                <input onChange={() => toggleTask(index)} type="checkbox" className="todo-checkbox" checked={task.status} />
                                <span className="todo-text">{task.task}</span>
                                <button className="delete-btn" onClick={() => deleteToDo(index)}>Delete</button>
                            </div>
                        )}
                    </div>

                    <div className="stats" id="stats" style={{ display: "flex" }}>
                        <span id="totalTasks">{tasks.length} tasks</span>
                        <span id="completedTasks">{tasks.reduce((acc, task) => task.status ? acc + 1 : acc, 0)} completed</span>
                    </div>
                </div>
            }

        </div>


    </div>)
}


export default ToDo;