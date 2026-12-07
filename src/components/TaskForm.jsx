import { useState} from "react"
function TaskForm() {
    const [titre, setTitre] = useState("");
    const [priority,setPriority] = useState("Moyenne");

  return (
    <>
      <form className="d-flex mt-1 mb-3 gap-2 p-2">
        <input 
            type="text"  
            placeholder="Ajouter une tache..."
            className="form-control"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
        />
        <select 
            className="form-select" 
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            >
            <option value="">Basse</option>
            <option value="">Moyenne</option>
            <option value="">Haut</option>
        </select>
        <button className="btn btn-primary py-1 px-3" type="submit">Ajouter</button>
    </form>
    </>
  )
}

export default TaskForm
