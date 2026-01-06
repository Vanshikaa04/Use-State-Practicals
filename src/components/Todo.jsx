import { useState } from "react";

export default function Todo() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  return (
    <div>
      <h3>Todo App</h3>
      <input className="form-control" onChange={(e) => setTask(e.target.value)} />
      <button className="btn btn-primary mt-2" onClick={() => setList([...list, task])}>
        Add
      </button>

      <ul className="list-group mt-3">
        {list.map((item, i) => (
          <li key={i} className="list-group-item d-flex justify-content-between">
            {item}
            <button className="btn btn-sm btn-danger"
              onClick={() => setList(list.filter((_, index) => index !== i))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
