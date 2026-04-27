import { useState } from 'react'; 
import './App.css';

function App() {
  const [input, setInput] = useState('')
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (input.trim() === '') return;

    setTasks([...tasks, input]);

    setInput('')
  }

  const removeTask = (indexToRemove) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToRemove);

    setTasks(updatedTasks);
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>To-Do App</h1>

        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Add a task'
        />

        <button onClick={addTask}>Add Task</button>

        <ul>
          {tasks.map((task, index) => (
            <li key={index} onClick={() => removeTask(index)}>
              {task}
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;
