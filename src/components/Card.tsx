type CardProps = {
    title: string;
    subtitle?: string;
    image?: string;
  };
  
  export function Card({ title, subtitle, image }: CardProps) {
    return (
      <div className="p-4 border rounded shadow-md bg-white flex flex-col items-center hover:shadow-lg transition">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-24 h-24 rounded-full object-cover mb-2"
          />
        )}
        <h2 className="font-bold">{title}</h2>
        {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
      </div>
    );
  }
  