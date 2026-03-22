import { Card } from "../components/Card";

export function CharactersPage() {
  // Ejemplo de datos estáticos (Aun no swe implementa la API)
  const characters = [
    { id: 1, name: "Rick Sanchez", status: "Alive", species: "Human", image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg" },
    { id: 2, name: "Morty Smith", status: "Alive", species: "Human", image: "https://rickandmortyapi.com/api/character/avatar/2.jpeg" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Personajes</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {characters.map((c) => (
          <Card
            key={c.id}
            title={c.name}
            subtitle={`${c.status} - ${c.species}`}
            image={c.image}
          />
        ))}
      </div>
    </div>
  );
}
