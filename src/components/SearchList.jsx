import { useState } from "react";

export default function SearchList() {
  const data = ["React", "Angular", "Vue"];
  const [search, setSearch] = useState("");

  return (
    <div>
      <h3>Search List</h3>
      <input className="form-control" onChange={(e) => setSearch(e.target.value)} />
      <ul className="list-group mt-2">
        {data.filter(i => i.toLowerCase().includes(search.toLowerCase()))
          .map((item, i) => (
            <li key={i} className="list-group-item">{item}</li>
          ))}
      </ul>
    </div>
  );
}
