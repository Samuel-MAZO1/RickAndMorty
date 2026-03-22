import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav className="bg-green-700 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Universo de Rick y Morty</h1>
      <div className="flex gap-4">
        <Link to="/characters" className="hover:underline">Personajes</Link>
        <Link to="/locations" className="hover:underline">Ubicaciones</Link>
        <Link to="/episodes" className="hover:underline">Episodios</Link>
      </div>
    </nav>
  );
}
