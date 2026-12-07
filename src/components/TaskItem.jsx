import { useState } from "react";
// Ce fichier contient laffichage dune tache
function TaskItem({ tache }) {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center  border-rounded-4 p-3 bg-white">
        <div className="d-flex ">
          <input type="checkbox" />
          <p>{tache.titre}</p>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <span className="badge rounded-pill px-2 py-2">{tache.priority}</span>
          <button>
            <i className="bi bi-trash fs-5"></i>
          </button>
          <button></button>
        </div>
      </div>
    </>
  );
}

export default TaskItem;
