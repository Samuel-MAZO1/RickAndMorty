import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { CharactersPage } from "./pages/CharactersPage";
import { LocationsPage } from "./pages/LocationsPage";
import { EpisodesPage } from "./pages/EpisodesPage";

export default function App() {
  return (
    <Router>

      <Navbar />
      <div className="p-6" style={{ minHeight: "calc(100vh - 64px)" } }>
        <Routes>
          <Route path="/characters" element={<CharactersPage />} />

          <Route path="/locations" element={<LocationsPage />} />

          <Route path="/episodes" element={<EpisodesPage />} />

          <Route path="*" element={<CharactersPage />} />
        </Routes>
      </div>
    </Router>
  );
}
