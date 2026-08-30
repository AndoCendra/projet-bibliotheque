import Navbar from "./components/Navbar";
import Livres from "./pages/Livres";
import Emprunts from "./pages/Emprunts";
import Adherents from "./pages/Adherents";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="container mt-3">

        <Routes>
            <Route path="/" element={<Livres />} />
         <Route path="/adherents" element={<Adherents />} />
<Route path="/emprunts" element={<Emprunts />} />
        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;