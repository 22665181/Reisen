const lists = [
  {
    title: "Southeast Asia Adventures",
    author: "@alex",
    img: "https://images.unsplash.com/photo-1519121785383-3229633bb75b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "European Capitals Tour",
    author: "@maria",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "National Parks USA Roadtrip",
    author: "@traveljunkie",
    img: "https://images.unsplash.com/photo-1500534314211-0a24cd03f2c0?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Wonders of South America",
    author: "@worldexplorer",
    img: "https://images.unsplash.com/photo-1548783307-9535482821f3?auto=format&fit=crop&w=800&q=80",
  },
];

export default function TrendingLists() {
  return (
    <section className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 pb-10">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">
          Trending Lists from the Community
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {lists.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="h-44">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-gray-900 leading-tight">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Created by {item.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
