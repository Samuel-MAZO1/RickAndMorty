import { Card } from "../components/Card";

export function LocationsPage() {
  const locations = [
    { id: 1, name: "Earth (C-137)", type: "Planet", dimension: "Dimension C-137" },
    { id: 2, name: "Abadango", type: "Cluster", dimension: "Unknown" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Ubicaciones</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {locations.map((loc) => (
          <Card
            key={loc.id}
            title={loc.name}
            subtitle={`${loc.type} - ${loc.dimension}`}
          />
        ))}
      </div>
    </div>
  );
}
