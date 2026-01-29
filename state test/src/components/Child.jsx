function Child({ setText }) {
  return (
    <div>
      <h3>Child ok</h3>

      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}

export default Child;