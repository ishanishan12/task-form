
import React, { useState } from 'react';

const NewForm = () => {

    const [task, setTask] = useState('');
    const [minutes, setMinutes] = useState('');

    const [tasks, setTasks] = useState(
        JSON.parse(localStorage.getItem('tasks')) || []
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        const newTask = {
            task: task,
            minutes: minutes
        };

        const updatedTasks = [...tasks, newTask];

        setTasks(updatedTasks);

        localStorage.setItem('tasks', JSON.stringify(updatedTasks));

        setTask('');
        setMinutes('');
    };

    return (
        <div>

            <form onSubmit={handleSubmit}>

                <input
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    type="text"
                    placeholder="Task"
                />

                <input
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    type="number"
                    placeholder="Minutes"
                />

                <button type="submit">Add</button>

            </form>

            <table border="1">
                <thead>
                    <tr>
                        <th>Task</th>
                        <th>Minutes</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((item, index) => (
                        <tr key={index}>
                            <td>{item.task}</td>
                            <td>{item.minutes}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
};

export default NewForm;
