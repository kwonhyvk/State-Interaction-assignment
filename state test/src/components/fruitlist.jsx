function FruitList() {
  const fruits = ["Apple", "Banana", "Orange", "Mango", "Grape"];

  return (
    <div>
      <h2>Fruit List</h2>

      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>

      <p>Total fruits: {fruits.length}</p>
    </div>
  );
}

export default FruitList;