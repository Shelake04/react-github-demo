import Student from "./Student";
import Counter from "./Counter";

function App() {
  return (
    <div>
      <h1>Day 4: React State & useState Hook 💡</h1>

      <Student name="Sakshi" course="React" status="Learning State" />
      <Student name="Aarav" course="Node.js" status="Practicing Props" />
      <Student name="Neha" course="MongoDB" status="Exploring Database" />

      <Counter />
    </div>
  );
}

export default App;
