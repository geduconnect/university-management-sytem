import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MasterSummary from "./pages/MasterSummary";
import Students from "./pages/Students";
import Payments from "./pages/Payments";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<MasterSummary />} />
          <Route path="/students" element={<Students />} />
          <Route path="/payments" element={<Payments />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
