import { useState } from "react";
import Child from "./child";

function Parent() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Parent Component</h2>
      <p>Test {text}</p>

      <Child setText={setText} />
    </div>
  );
}

export default Parent;