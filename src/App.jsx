import { Routes, Route } from "react-router-dom"
import Registration from "./components/registration/Registration";
import Home from "./pages/Home";

function App() {
  return (
    <routes>
      <route path="/Home" element={<Home />}></route>
    </routes>
  );
}

export default App;
