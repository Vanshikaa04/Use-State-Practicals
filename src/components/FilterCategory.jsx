import { useState } from "react";

export default function FilterCategory() {
  const items = [
    { name: "Shirt", cat: "Clothing" },
    { name: "Laptop", cat: "Electronics" }
  ];
  const [cat, setCat] = useState("");

  return (
    <div>
      <h3>Filter Category</h3>
      <button className="btn btn-info me-2" onClick={() => setCat("Clothing")}>Clothing</button>
      <button className="btn btn-info" onClick={() => setCat("Electronics")}>Electronics</button>

      <ul className="list-group mt-2">
        {items.filter(i => !cat || i.cat === cat).map((i, index) => (
          <li key={index} className="list-group-item">{i.name}</li>
        ))}
      </ul>
    </div>
  );
}
