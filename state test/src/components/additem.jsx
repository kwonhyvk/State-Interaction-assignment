import { useState } from "react";

function AddItem() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  const handleAdd = () => {
    if (item === "") return;

    setItems([...items, item]);
    setItem("");
  };

  return (
    <div>
      <h2>Add Item</h2>

      <input
        type="text"
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {items.map((it, index) => (
          <li key={index}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

export default AddItem;