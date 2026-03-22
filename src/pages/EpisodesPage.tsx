import { Card } from "../components/Card";

export function EpisodesPage() {
  const episodes = [
    { id: 1, name: "Pilot", episode: "S01E01", air_date: "December 2, 2013" },
    { id: 2, name: "Lawnmower Dog", episode: "S01E02", air_date: "December 9, 2013" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Episodios</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {episodes.map((ep) => (
          <Card
            key={ep.id}
            title={ep.name}
            subtitle={`${ep.episode} - ${ep.air_date}`}
          />
        ))}
      </div>
    </div>
  );
}
