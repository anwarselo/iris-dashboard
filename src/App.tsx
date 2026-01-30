import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import IrisPart1 from "./pages/IrisPart1";
import IrisPart2 from "./pages/IrisPart2";
import SalesInterview from "./pages/SalesInterview";
import ProcurementInterview from "./pages/ProcurementInterview";
import { TestControlPanel } from "./pages/TestControlPanel";

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/test" element={<TestControlPanel />} />
        <Route path="/iris-part1" element={<IrisPart1 />} />
        <Route path="/iris-part2" element={<IrisPart2 />} />
        <Route path="/sales-interview" element={<SalesInterview />} />
        <Route path="/procurement-interview" element={<ProcurementInterview />} />
      </Routes>
    </div>
  );
}

export default App;
