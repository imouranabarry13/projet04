
import { useState } from 'react';
import './App.css'
import Filter from './components/Filter'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList';

function App() {
  const [taches,setTaches] = useState([
  { id: 1, titre: "Apprendre JavaScript", priority: "haute", isdone: false },
  { id: 2, titre: "Réviser React", priority: "moyenne", isdone: true },
  { id: 3, titre: "Faire les exercices Python", priority: "haute", isdone: false },
  { id: 4, titre: "Apprendre les hooks React", priority: "haute", isdone: false }
]);

  return (
    <>
    <div className="bg-light container card shadow-sm">
      <h1 className='text-center  font-weight-900 mb-4'>Gestionnaire des taches</h1>
      <TaskForm />
      <Filter />
      <TaskList tasks={taches} />
    </div>
    </>
  )
}

export default App
