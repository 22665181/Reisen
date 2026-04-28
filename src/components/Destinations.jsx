const spots = [
  {
    name: "Maldives",
    subtitle: "Indian Ocean",
    img: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Petra",
    subtitle: "Jordan",
    img: "https://images.unsplash.com/photo-1548783307-9535482821f3?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Kyoto",
    subtitle: "Japan",
    img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Destinations() {
  return (
    <section className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 pb-10">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">
          Discover Your Next Destination
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {spots.map((spot) => (
            <div
              key={spot.name}
              className="relative rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <img
                src={spot.img}
                alt={spot.name}
                className="w-full h-40 md:h-44 object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <p className="text-sm font-semibold">{spot.name}</p>
                <p className="text-[11px] text-gray-200">{spot.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
