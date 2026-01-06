export default function ListRender() {
  const items = ["Apple", "Banana", "Mango"];

  return (
    <div>
      <h3>List Rendering</h3>
      <ul className="list-group">
        {items.map((item, i) => (
          <li key={i} className="list-group-item">{item}</li>
        ))}
      </ul>
    </div>
  );
}
