import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
        <div className="relative rounded-2xl overflow-hidden">
          <div className="h-[360px] md:h-[420px] w-full bg-gray-300">
            <img
              src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1400&q=80"
              alt="Travel collage"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-black/40">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-snug">
              Dream, Plan, and Conquer
              <br />
              Your World
            </h1>
            <p className="mt-4 max-w-xl text-sm md:text-base text-gray-100">
              Create collaborative travel bucket lists, get votes from friends,
              and turn your dreams into plans.
            </p>
             <Link
              to="/bucket-list"
              className="mt-6 px-6 py-2.5 rounded-md bg-blue-600 text-sm md:text-base text-white font-medium hover:bg-blue-700"
            >
              Create Your Bucket List
             </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
