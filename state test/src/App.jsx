import Counter from "./components/counter";
import ToggleMessage from "./components/togglemessage";
import LoginStatus from "./components/loginstatus";
import FruitList from "./components/fruitlist";
import AddItem from "./components/additem";
import Parent from "./components/parent";
import SimpleForm from "./components/simpleform";

function App() {
  return (
    <div>
      <Counter />
      <ToggleMessage />
      <LoginStatus />
      <FruitList />
      <AddItem />
      <Parent />
      <SimpleForm />
    </div>
  );
}

export default App;