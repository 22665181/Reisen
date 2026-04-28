export default function Journeys() {
  return (
    <section className="bg-gray-50 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">
          Journeys That Inspire
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition flex">
            <div className="w-32 md:w-40 h-full">
              <img
                src="https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=600&q=80"
                alt="Andes"
                className="w-full h-full object-cover rounded-l-xl"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <p className="text-[11px] font-semibold text-amber-500 mb-1 uppercase tracking-wide">
                Community Story
              </p>
              <h3 className="text-sm font-semibold text-gray-900">
                Finding Myself in the Andes
              </h3>
              <p className="mt-2 text-xs text-gray-600 line-clamp-3">
                The trek was grueling, but the views from the summit were life-changing. It taught me about silence and the beauty of our planet...
              </p>
              <button className="mt-3 text-xs text-blue-600 font-medium">
                Read More →
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition flex">
            <div className="w-32 md:w-40 h-full">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
                alt="Bangkok food"
                className="w-full h-full object-cover rounded-l-xl"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <p className="text-[11px] font-semibold text-emerald-500 mb-1 uppercase tracking-wide">
                Travel Tip
              </p>
              <h3 className="text-sm font-semibold text-gray-900">
                A Foodie's Guide to Bangkok
              </h3>
              <p className="mt-2 text-xs text-gray-600 line-clamp-3">
                Forget the fancy restaurants. The real culinary treasures of Bangkok are found in its vibrant street stalls...
              </p>
              <button className="mt-3 text-xs text-blue-600 font-medium">
                Read More →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
