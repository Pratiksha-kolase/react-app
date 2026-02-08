import './App.css';
import useTasks from './hooks/useTasks';
import TaskList from './components/TaskList';
import TaskInput from './components/TaksInput';
function App() {
  const { tasks, setTasks } = useTasks();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      <TaskInput setTasks={setTasks} />
      <TaskList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;
